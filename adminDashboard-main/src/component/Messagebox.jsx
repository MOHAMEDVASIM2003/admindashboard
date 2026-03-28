import React, { useState, useEffect, useRef } from 'react';
import { Box, Button, Typography, FormControl, OutlinedInput } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import Messagefilter from './Messagefilter';
import Messagetableset from './Messagetableset';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import PrintIcon from '@mui/icons-material/Print';
import SendIcon from '@mui/icons-material/Send';
import MicIcon from '@mui/icons-material/Mic';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import FormatColorTextIcon from '@mui/icons-material/FormatColorText';
import { styled } from '@mui/material/styles';
import { ButtonBase } from '@mui/material';
import { sendEmail } from '../api/apiService';
const StyledWrapper = styled('div')({
  '.mui-button': {
    display: 'block',
    position: 'relative',
    width: '50px',
    height: '50px',
    margin: 0,
    overflow: 'hidden',
    outline: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    border: 0,
    '&::before': {
      content: '""',
      position: 'absolute',
      borderRadius: '50%',
      inset: '6px',
      border: '2px solid black',
      transition:
        'opacity 0.4s cubic-bezier(0.77, 0, 0.175, 1) 80ms, transform 0.5s cubic-bezier(0.455, 0.03, 0.515, 0.955) 80ms',
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      borderRadius: '50%',
      inset: '6px',
      border: '3px solid #599a53',
      transform: 'scale(1.3)',
      opacity: 0,
      transition:
        'opacity 0.4s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    },
    '&:hover::before, &:focus::before': {
      opacity: 0,
      transform: 'scale(0.7)',
    },
    '&:hover::after, &:focus::after': {
      opacity: 1,
      transform: 'scale(1)',
    },
  },

  '.button-box': {
    display: 'flex',
    position: 'absolute',
    top: 0,
    left: 0,
    transition: '0.4s',
  },

  '.mui-button:hover .button-box, .mui-button:focus .button-box': {
    transform: 'translateX(-45px)',
  },

  '.button-elem': {
    display: 'block',
    width: '20px',
    height: '20px',
    margin: '15px 10px 0 10px',
    transform: 'rotate(360deg)',
    fill: '#f0eeef',
    '& svg': {
      width: '100%',
      height: '100%',
      fill: 'black',
    },
  },
});

const AnimatedMessageItem = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5, triggerOnce: false });
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.7, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }}
      transition={{ duration: 0.2, delay }}
      style={{ marginBottom: '1rem' }}
    >
      {children}
    </motion.div>
  );
};

const Messagebox = (props) => {
  const { inboxtabledata, setinboxtabledata, inboxdetail, setinboxdetail } = props;
  const [messagevisible, setmessagevisible] = useState(true);
  const [indiviualmessagedata, setindiviualmessagedata] = useState({});
  const [message, setmessage] = useState("");
  const [starred, setstarred] = useState();
  const [name, setname] = useState('');
  const [data, setdata] = useState([])
  const handleadd = () => {
    const date = new Date();
    const person =indiviualmessagedata.person;
    var email=person.split('<');
    email=email[1].substring(0,email[1].length-1)
    
    sendEmail({to:email,date:date,text:message})
    .then((res)=>{
      if(res==='scucess'){
        const newtext={message:message,sender:'tamiltamil453388@gmail.com',date:date}
        setindiviualmessagedata({...indiviualmessagedata,text:indiviualmessagedata.text.push(newtext)})
      }
      else{
        // Offline mode: add message locally
        const newtext={message:message,sender:'tamiltamil453388@gmail.com',date:date}
        setindiviualmessagedata({...indiviualmessagedata,text:indiviualmessagedata.text.push(newtext)})
      }
    })
    .catch(err=>{
      // Offline mode: add message locally
      const newtext={message:message,sender:'tamiltamil453388@gmail.com',date:date}
      setindiviualmessagedata({...indiviualmessagedata,text:indiviualmessagedata.text.push(newtext)})
    })
    

    setmessage("");
  };
  useEffect(() => {
  if (indiviualmessagedata && indiviualmessagedata.person) {
    let name = indiviualmessagedata.person.split('<')[0];
    name = name.trim().substring(1, name.length - 1);
    setname(name);

    const textData = indiviualmessagedata.text;

    // Sort by ascending date (oldest first)
    if (Array.isArray(textData)) {
      const sorted = [...textData].sort((a, b) => new Date(a.date) - new Date(b.date));
      setdata(sorted);
      console.log(sorted, 'sorted data (oldest to newest)');
    } else {
      console.warn('text is not an array:', textData);
      setdata([]); // fallback to empty array
    }
  }
}, [indiviualmessagedata]);


  useEffect(() => {
    setstarred(indiviualmessagedata.starred);
  }, [indiviualmessagedata]);

  const sentorget = (props) => {
    if (props === 'req') {
      return {
        width: '60%',
        height: 'fit-content',
        position: 'relative',
        backgroundColor: '#F5F5F5',
        color: 'black',
        p: 1,
        marginBottom: '10px',
        borderRadius: '16px 16px 16px 4px',
      };
    } else {
      return {
        width: '60%',
        height: 'fit-content',
        position: 'relative',
        backgroundColor: '#4880FF',
        left: '37%',
        color: 'white',
        p: 1,
        marginBottom: '10px',
        borderRadius: '16px 16px 4px 16px',
      };
    }
  };

  const fontcolored = (props) => {
    switch (props) {
      case 'primary':
        return {
          borderColor: '#00B69B',
          color: '#00B69B',
          backgroundColor: 'rgba(0, 182, 155, 0.1)',
          backdropFilter: 'blur(4px)',
        };
      case 'social':
        return {
          borderColor: '#5A8CFF',
          color: '#5A8CFF',
          backgroundColor: 'rgba(90, 140, 255, 0.1)',
          backdropFilter: 'blur(4px)',
        };
      case 'work':
        return {
          borderColor: '#FD9A56',
          color: '#FD9A56',
          backgroundColor: 'rgba(253, 154, 86, 0.1)',
          backdropFilter: 'blur(4px)',
        };
      case 'friend':
        return {
          borderColor: '#D456FD',
          color: '#D456FD',
          backgroundColor: 'rgba(212, 86, 253, 0.1)',
          backdropFilter: 'blur(4px)',
        };
      default:
        return {};
    }
  };

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      {messagevisible ? (
        <Box sx={{ width: '100%', height: '100%' }}>
          <Box sx={{ width: '100%', height: '15%', display: 'flex', alignItems: 'center' }}>
            <Messagefilter
              inboxtabledata={inboxtabledata}
              setinboxtabledata={setinboxtabledata}
              inboxdetail={inboxdetail}
              setinboxdetail={setinboxdetail}
            />
          </Box>
          <Box sx={{ width: '100%', height: '85%' }}>
            <Messagetableset
              inboxtabledata={inboxtabledata}
              inboxdetail={inboxdetail}
              setinboxdetail={setinboxdetail}
              setmessagevisible={setmessagevisible}
              setindiviualmessagedata={setindiviualmessagedata}
            />
          </Box>
        </Box>
      ) : (
        <Box sx={{ width: '100%', height: '70vh', display: 'flex', flexDirection: 'column',justifyContent:'space-between' }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              height: '15%',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <Box sx={{ width: '60%', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
              <StyledWrapper>
                <ButtonBase className="mui-button" onClick={() => setmessagevisible(true)}>
                  <Box className="button-box">
                    <span className="button-elem">
                      <svg viewBox="0 0 24 24">
                        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                      </svg>
                    </span>
                    <span className="button-elem">
                      <svg viewBox="0 0 24 24">
                        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                      </svg>
                    </span>
                  </Box>
                </ButtonBase>
              </StyledWrapper>
              <Typography sx={{ fontSize: '26px', fontWeight: 700, letterSpacing: '1px' }}>
                {name}
              </Typography>
              <Typography sx={{ ...fontcolored(indiviualmessagedata.type), height: 'fit-content' }}>
                {indiviualmessagedata.label}
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                width: 'fit-content',
                mr: '20px',
                background: 'transparent',
                backdropFilter: 'blur(4px)',
                borderRadius: '10px',
                height: 'fit-content',
                py: 1,
                alignItems: 'center',
                justifyContent: 'space-around',
              }}
            >
              <Box sx={{ px: "5px", borderRadius: '1px solid  #979797' }}><PrintIcon sx={{ fontSize: '20px' }} /></Box>
              <Box sx={{ px: "5px", borderRadius: '1px solid  #979797' }}><StarIcon
                sx={{ color: starred === 'true' ? 'gold' : 'black', cursor: 'pointer', fontSize: '20px' }}
                onClick={() => {
                  const newStatus = starred === 'true' ? 'false' : 'true';
                  setstarred(newStatus);
                  setindiviualmessagedata((prev) => ({
                    ...prev,
                    starred: newStatus,
                  }));
                  setinboxdetail((prev) =>
                    prev.map((item) =>
                      item.id === indiviualmessagedata.id ? { ...item, starred: newStatus } : item
                    )
                  );
                }}
              /></Box>
              <Box sx={{ px: "5px", borderRadius: '1px solid  #979797' }}>
                <DeleteIcon
                  sx={{ cursor: 'pointer', fontSize: '20px' }}
                  onClick={() => {
                    setinboxdetail((prev) =>
                      prev.map((item) =>
                        item.id === indiviualmessagedata.id ? { ...item, location: 'bin' } : item
                      )
                    );
                    console.log('bin box click');
                  }}
                />
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              height: '70%',
              py: '20px',
              overflowY: 'auto',
              borderTop: '1px solid gray',
              borderBottom: '1px solid gray',
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {data &&
              data.map((data, index) => (
                <AnimatedMessageItem key={index} delay={index * 0.1}>
                  {data.sender.includes('tamiltamil453388@gmail.com') ? (
                    <Box sx={{ ...sentorget(data.sender.includes('tamiltamil453388@gmail.com') ? 'res' : 'req') }}>
                      <Typography sx={{ textAlign: 'justify' }}>{data.message}</Typography>
                      <Typography sx={{ textAlign: 'end' }}>
                        {new Date(data.date).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: true,
                        })}{' '}
                        <span style={{ fontSize: '20px', cursor: 'pointer' }}>⋮</span>
                      </Typography>
                    </Box>
                  ) : (

                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'flex-end',
                        justifyContent: 'end',
                        width: '60%',
                        ml: '20px'
                      }}
                    >
                      <Box
                        sx={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          background: '#D8D8D8',
                          position: 'relative',
                          bottom: 0,
                          right: 0,
                          mr: '5px',
                        }}
                      ></Box>
                      <Box sx={{ ...sentorget(data.from === 'tamiltamil453388@gmail.com' ? 'res' : 'req'), width: '90%' }}>
                        <Typography sx={{ textAlign: 'justify' }}>{data.message}</Typography>
                        <Typography sx={{ textAlign: 'end' }}>
                          {new Date(data.date).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true,
                          })}{' '}
                          <span style={{ fontSize: '20px', cursor: 'pointer' }}>⋮</span>
                        </Typography>
                      </Box>
                    </Box>
                  )}
                </AnimatedMessageItem>
              ))}
          </Box>

          <Box
            sx={{
              height: '10%',
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px',
              backgroundColor: '#fff',
              borderRadius: '8px',
              
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                width: '100%',
                gap: '8px',
              }}
            >
              <MicIcon
                sx={{
                  color: '#666',
                  fontSize: '20px',
                  cursor: 'pointer',
                }}
              />
              <FormControl
                variant="outlined"
                sx={{
                  flexGrow: 1,
                  height: '100%',
                }}
              >
                <OutlinedInput
                  id="message-input"
                  placeholder="Write message"
                  value={message}
                  onChange={(e) => setmessage(e.target.value)}
                  sx={{
                    width: '100%',
                    height: '36px',
                    borderRadius: '4px',
                    backgroundColor: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      border: 'none',
                    },
                    '& input': {
                      padding: '8px 12px',
                      fontSize: '14px',
                      color: '#333',
                    },
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && message.trim()) {
                      handleadd();
                    }
                  }}
                />
              </FormControl>
              <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, mr: '20px', alignItems: 'center' }}>
                <AttachFileIcon
                  sx={{
                    color: '#666',
                    fontSize: '20px',
                    cursor: 'pointer',
                  }}
                />
                <FormatColorTextIcon
                  sx={{
                    color: '#666',
                    fontSize: '20px',
                    cursor: 'pointer',
                  }}
                />
                <Button
                  variant="contained"
                  onClick={handleadd}
                  disabled={!message.trim()}
                  sx={{
                    minWidth: '80px',
                    height: '36px',
                    borderRadius: '4px',
                    backgroundColor: '#007bff',
                    color: '#fff',
                    textTransform: 'none',
                    fontSize: '14px',
                    fontWeight: 500,
                    padding: '0 12px',
                    '&:hover': {
                      backgroundColor: '#0056b3',
                    },
                    '&:disabled': {
                      backgroundColor: '#cccccc',
                      color: '#666',
                    },
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  Send
                  <SendIcon
                    fontSize="small"
                    sx={{
                      color: '#fff',
                    }}
                  />
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Messagebox;