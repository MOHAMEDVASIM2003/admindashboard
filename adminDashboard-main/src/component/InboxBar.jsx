import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  FormGroup,
} from '@mui/material';
import {
  AiOutlineMail,
  AiOutlineStar,
  AiOutlineWarning
} from 'react-icons/ai';
import { FiSend, FiEdit } from 'react-icons/fi';
import { BiMessageAltError } from 'react-icons/bi';
import { RiDeleteBin6Line } from 'react-icons/ri';

const InboxBar = (props) => {
  const {
    bin,
    starred,
    totalmess,
    draft,
    spam,
    important,
    sent,
    inboxdetail,
    setinboxtabledata
  } = props;
  const [selectedcheck, setSelectedcheck] = useState({
    primary: false,
    social: false,
    work: false,
    friend: false
  });
  const [selecttype, setselecttype] = useState('');
  const [duplicateinboxtabledata, setduplicatetabledata] = useState(inboxdetail);

  const handleChange = (event) => {
    const { name, checked } = event.target;
    setSelectedcheck((prev) => ({
      ...prev,
      [name]: checked
    }));
  };

  useEffect(() => {
    const filterMap = {
      all: inboxdetail,
      starred: inboxdetail.filter(data => data.starred === 'true'),
      draft: inboxdetail.filter(data => data.location === 'draft'),
      sent: inboxdetail.filter(data => data.location === 'sent'),
      important: inboxdetail.filter(data => data.location === 'important'),
      bin: inboxdetail.filter(data => data.location === 'bin'),
      spam: inboxdetail.filter(data => data.location === 'spam')
    };
    const data = filterMap[selecttype] || inboxdetail;
    setinboxtabledata(data);
    setduplicatetabledata(data);
  }, [selecttype, inboxdetail, setinboxtabledata]);

  useEffect(() => {
    let final = [];

    if (selectedcheck.primary) {
      final = final.concat(duplicateinboxtabledata.filter(data => data.type === 'primary'));
    }
    if (selectedcheck.work) {
      final = final.concat(duplicateinboxtabledata.filter(data => data.type === 'work'));
    }
    if (selectedcheck.social) {
      final = final.concat(duplicateinboxtabledata.filter(data => data.type === 'social'));
    }
    if (selectedcheck.friend) {
      final = final.concat(duplicateinboxtabledata.filter(data => data.type === 'friend'));
    }

    const noneChecked = !selectedcheck.primary && !selectedcheck.work && !selectedcheck.social && !selectedcheck.friend;
    setinboxtabledata(noneChecked ? duplicateinboxtabledata : final);
  }, [selectedcheck, duplicateinboxtabledata, setinboxtabledata]);

  const buttonBaseStyle = (active) => ({
    width: '80%',
    display: 'flex',
    justifyContent: 'space-between',
    px: 1.5,
    py: 0.5,
    my: 0.1,
    borderRadius: '6px',
    textTransform: 'none',
    color: active ? '#4880FF' : '#000',
    backgroundColor: active ? 'rgba(72, 128, 255, 0.1)' : 'transparent',
    '&:hover': {
      backgroundColor: 'rgba(72, 128, 255, 0.1)',
      color: '#4880FF',
      '& .MuiTypography-root': {
        color: '#4880FF'
      }
    }
  });

  const checkboxcolor = (name) => {
    switch (name) {
      case 'primary':
        return { color: '#00B69B' };
      case 'social':
        return { color: '#5A8CFF' };
      case 'work':
        return { color: '#FD9A56' };
      case 'friend':
        return { color: '#D456FD' };
      default:
        return {};
    }
  };

  const renderNavButton = (icon, label, count, type) => (
    <Button sx={buttonBaseStyle(selecttype === type)} onClick={() => setselecttype(type)}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {React.cloneElement(icon, {
          size: 16,
          color: selecttype === type ? '#4880FF' : undefined // Let hover handle the color change
        })}
        <Typography sx={{ fontSize: '12px' }}>{label}</Typography>
      </Box>
      <Typography sx={{ fontSize: '10px', color: selecttype === type ? '#4880FF' : '#888' }}>
        {count}
      </Typography>
    </Button>
  );

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: 1.5,
        bgcolor: '#f5f7fa'
      }}
    >
      {/* Compose Button with 80% Width, Moved Left */}
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
        <Button
          sx={{
            background: '#4880FF',
            fontSize: '12px',
            fontWeight: 500,
            width: '80%',
            color: '#fff',
            borderRadius: '8px',
            py: 0.8,
            mb: 1.5,
            ml: 0.5, // Move left by 4px
            textTransform: 'none',
            '&:hover': {
              background: '#4880FF',
              filter: 'brightness(1.1)'
            }
          }}
        >
          +Compose
        </Button>
      </Box>

      {/* My Email Section, Moved Left */}
      <Box sx={{ width: '100%', mb: 1.5, ml: 0.5 }}> {/* Move left by 4px */}
        <Typography sx={{ fontSize: '12px', fontWeight: 500, mb: 0.5,  color: 'black',textAlign:'start' }}>
          My Email
        </Typography>

        {renderNavButton(<AiOutlineMail />, 'Inbox', totalmess, 'all')}
        {renderNavButton(<AiOutlineStar />, 'Starred', starred, 'starred')}
        {renderNavButton(<FiSend />, 'Sent', sent, 'sent')}
        {renderNavButton(<FiEdit />, 'Draft', draft, 'draft')}
        {renderNavButton(<AiOutlineWarning />, 'Spam', spam, 'spam')}
        {renderNavButton(<BiMessageAltError />, 'Important', important, 'important')}
        {renderNavButton(<RiDeleteBin6Line />, 'Bin', bin, 'bin')}
      </Box>

      {/* Label Section */}
      <Box sx={{ width: '80%' }}>
        <Typography sx={{ fontSize: '12px', fontWeight: 500, mb: 0.5, color: 'black',textAlign:'start' }}>
          Label
        </Typography>
        <FormGroup sx={{ml:'10px'}}>
          {['primary', 'social', 'work', 'friend'].map((name) => (
            <FormControlLabel
              key={name}
              control={
                <Checkbox
                  size="small"
                  name={name}
                  checked={selectedcheck[name]}
                  onChange={handleChange}
                  sx={{ ...checkboxcolor(name), '& .MuiSvgIcon-root': { fontSize: 16 }, p: 0 }}
                />
              }
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', gap: 0.3 }}>
                  
                  <Typography
                    sx={{
                      fontSize: '12px',
                      textTransform: 'capitalize',
                      color: checkboxcolor(name).color,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {name}
                  </Typography>
                </Box>
              }
              sx={{
                my: 0.1,
                width: '100%',
                m: 0,
                gap: 0.3,
                '& .MuiFormControlLabel-label': {
                  width: 'calc(100% - 24px)',
                  overflow: 'hidden'
                }
              }}
            />
          ))}
        </FormGroup>
        <Typography sx={{ color: '#888', fontSize: '10px', mt: 0.5, cursor: 'pointer' }}>
          + Create New Label
        </Typography>
      </Box>
    </Box>
  );
};

export default InboxBar;