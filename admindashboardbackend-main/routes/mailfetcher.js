const express = require('express');
const router = express.Router();

const Email = require('../Model/Mailboxdetail');
const fetchEmails = require('./imap_fetch')




// API endpoint to retrieve emails from MongoDB
router.get('/data', async (req, res) => {
  try {
    const emails = await Email.find().sort({ date: -1 });
    const extractEmail = (person) => {
      const match = person.match(/<(.+?)>/);
      return match ? match[1] : person.trim().replace(/^"|"$/g, '');
    };

    let formattedData = [];

    for (let i = 0; i < emails.length; i++) {
      const email = emails[i];
      const personRaw = email.from.includes('tamiltamil') ? email.to : email.from;
      const person = extractEmail(personRaw); // Extracted email address

      const index = formattedData.findIndex(item => extractEmail(item.person) === person);

      const newText = { message: email.text, date: email.date,sender:email.from };

      if (index >= 0) {
        formattedData[index].text.push(newText);
      } else {
        formattedData.push({
          person: personRaw, // Optional: store raw for display
          subject: email.subject,
          text: [newText],
          label: email.label,
          starred: email.starred
        });
      }
    }


    console.log(formattedData, 'email combined')
    res.status(200).json(formattedData);
  } catch (err) {
    console.error('Error retrieving emails:', err);
    res.status(500).json({ error: 'Failed to retrieve emails' });
  }
});

module.exports = router;