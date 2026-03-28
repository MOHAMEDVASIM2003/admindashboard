import React, { useState, useEffect } from 'react';
import {
  Box,
  FormControl,
  OutlinedInput,
  InputAdornment,
  IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import PrintIcon from '@mui/icons-material/Print';

const Messagefilter = (props) => {
  const { setinboxtabledata, inboxdetail } = props;
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const data = inboxdetail.filter((data) =>
      data.sender_name?.toLowerCase().includes(searchText.toLowerCase())
    );
    if (searchText === '') {
      setinboxtabledata(inboxdetail);
    } else {
      setinboxtabledata(data);
    }
  }, [searchText, inboxdetail, setinboxtabledata]);

  return (
    <Box
      sx={{
        width: '100%',
        height: 'fit-content',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
       
        backgroundColor: 'transparent',
       
      }}
    >
      <FormControl
        variant="outlined"
        sx={{
          width: '30%',
          backgroundColor: '#F5F6F7',
          borderRadius: '30px',
          boxShadow: 'inset 0 0 0 1px #E0E0E0',
          ml:'20px'
        }}
      >
        <OutlinedInput
          id="search-input"
          placeholder="Search mail"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          sx={{
            height: '30px',
            pl: 1,
            borderRadius: '30px',
            fontSize: '14px',
            backgroundColor: '#F5F6F7'
          }}
          startAdornment={
            <InputAdornment position="start">
              <SearchIcon sx={{ fontSize: 20, color: '#555' }} />
            </InputAdornment>
          }
        />
      </FormControl>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#fff',
          borderRadius: '6px',
          boxShadow: '0px 1px 2px rgba(0,0,0,0.1)',
          mr:'20px'
        }}
      >
        <IconButton>
          <StarIcon sx={{ fontSize: 15 }} />
        </IconButton>
        <IconButton>
          <PrintIcon sx={{ fontSize: 15 }} />
        </IconButton>
        <IconButton>
          <DeleteIcon sx={{ fontSize: 15 }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Messagefilter;
