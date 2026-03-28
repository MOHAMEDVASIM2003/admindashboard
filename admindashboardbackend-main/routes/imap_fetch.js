const Imap = require('imap');
const { simpleParser } = require('mailparser');
require('dotenv').config();
const Email = require('../Model/Mailboxdetail');

const POLL_INTERVAL_MS = 30 * 1000; // 1 minute

const imapConfig = {
  user: process.env.EMAIL_USER,
  password: process.env.EMAIL_PASS,
  host: 'imap.gmail.com',
  port: 993,
  tls: true,
  tlsOptions: { rejectUnauthorized: false }
};

const foldersToFetch = ['INBOX', '[Gmail]/Sent Mail'];

const processMailbox = (imap, boxName) => {
  return new Promise((resolve, reject) => {
    imap.openBox(boxName, true, (err, box) => {
      if (err) return reject(err);

      imap.search(['ALL'], (err, results) => {
        if (err || !results.length) return resolve();

        const fetch = imap.fetch(results, { bodies: '', markSeen: false });

        fetch.on('message', (msg) => {
          msg.on('body', (stream) => {
            simpleParser(stream, async (err, parsed) => {
              if (err) return console.error(`Parse error in ${boxName}:`, err);

              const emailData = {
                from: parsed.from?.text || 'Unknown',
                to: parsed.to?.text || 'Unknown',
                subject: parsed.subject || 'No Subject',
                date: parsed.date || new Date(),
                text: parsed.text?.trim() || parsed.html?.trim() || 'No content',
                messageId: parsed.messageId || '',
                starred: false,
                label: 'primary',
                mailbox: boxName
              };

              // Labeling logic
              if (emailData.from.includes('@gmail.com')) {
                const known = ['ramanathan'];
                emailData.label = known.includes(emailData.from.split('@')[0].toLowerCase()) ? 'work' : 'customers';
              }

              try {
                const exists = await Email.findOne({ messageId: emailData.messageId });
                if (!exists) {
                  await new Email(emailData).save();
                  console.log(`✅ Saved: ${emailData.subject} (${boxName})`);
                } else {
                  console.log(`⏩ Skipped duplicate: ${emailData.subject}`);
                }
              } catch (err) {
                console.error(`❌ DB Error: ${emailData.subject}`, err);
              }
            });
          });
        });

        fetch.once('end', () => {
          console.log(`✅ Completed: ${boxName}`);
          resolve();
        });
      });
    });
  });
};

const pollEmails = () => {
  const imap = new Imap(imapConfig);

  imap.once('ready', async () => {
    console.log('📥 IMAP connected');
    for (const folder of foldersToFetch) {
      try {
        await processMailbox(imap, folder);
      } catch (err) {
        console.error(`❌ Error in ${folder}:`, err);
      }
    }
    imap.end();
  });

  imap.once('error', (err) => {
    console.error('❗ IMAP error:', err);
  });

  imap.once('end', () => {
    console.log('🔌 IMAP connection closed. Polling again in 30s...');
    setTimeout(pollEmails, POLL_INTERVAL_MS);
  });

  imap.connect();
};

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.error('Missing EMAIL_USER or EMAIL_PASS in .env');
  process.exit(1);
}

pollEmails();
