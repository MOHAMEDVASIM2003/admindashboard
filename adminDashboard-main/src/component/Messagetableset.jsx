import React, { useState } from 'react';
import {
  Box,
  Checkbox,
  Typography,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TablePagination,
  TableRow,
  Paper,
} from '@mui/material';
import { Star, StarBorder } from '@mui/icons-material';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';

function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton onClick={handleFirstPageButtonClick} disabled={page === 0}>
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0}>
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton onClick={handleNextButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1}>
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton onClick={handleLastPageButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1}>
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

TablePaginationActions.propTypes = {
  count: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
};

const Messagetableset = ({ inboxtabledata, inboxdetail, setinboxdetail, setmessagevisible, setindiviualmessagedata }) => {
  const [page, setPage] = useState(0);
  const rowsPerPage = 5; // Fixed rows
  const [selected, setSelected] = useState({});

  const toggleSelect = (index) => {
    setSelected((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleStar = (index) => {
    const message = inboxtabledata[index];
    const newStarredStatus = message.starred === 'true' ? 'false' : 'true';

    setinboxdetail((prev) =>
      prev.map((item) => (item.id === message.id ? { ...item, starred: newStarredStatus } : item))
    );
  };

  const handlemessage = (row) => {
    setmessagevisible((prev) => !prev);
    setindiviualmessagedata(row);
  };

  const fontcolored = (type) => {
    switch (type) {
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
      case 'customers':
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

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const paginatedRows = inboxtabledata.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const emptyRows = Math.max(0, rowsPerPage - paginatedRows.length);

  return (
    <TableContainer
      component={Paper}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%', // Ensure parent has defined height
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <Table stickyHeader sx={{ minWidth: '100%', height: '100%' }}>
          <TableBody>
            {paginatedRows?.map((row, index) => {
              const realIndex = page * rowsPerPage + index;
              const isStarred = row.starred === 'true';
              const name = row.person.split('<');
              const date = row.text.sort((a, b) => new Date(b.date) - new Date(a.date));
              const time = new Date(date[date.length - 1].date).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <TableRow key={row.id} hover sx={{ height: `${100 / rowsPerPage}%` }}>
                  <TableCell sx={{ padding: '8px' }}>
                    <Checkbox
                      checked={!!selected[realIndex]}
                      onChange={() => toggleSelect(realIndex)}
                      size="12px"
                      sx={{ ...fontcolored(row.label), borderRadius: '50%', fontSize: '12px' }}
                    />
                  </TableCell>
                  <TableCell sx={{ padding: '8px' }}>
                    <IconButton onClick={() => toggleStar(realIndex)} size="16px">
                      {isStarred ? (
                        <Star sx={{ color: '#fbc02d', fontSize: '16px' }} />
                      ) : (
                        <StarBorder sx={{ fontSize: '16px' }} />
                      )}
                    </IconButton>
                  </TableCell>
                  <TableCell>
                    <Typography>{row.label}</Typography>
                  </TableCell>
                  <TableCell onClick={() => handlemessage(row)} sx={{ cursor: 'pointer', padding: '8px' }}>
                    <Typography variant="subtitle2" noWrap fontWeight={500}>
                      {name[0]}
                    </Typography>
                  </TableCell>
                  <TableCell onClick={() => handlemessage(row)} sx={{ cursor: 'pointer', padding: '8px' }}>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {row.subject}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ padding: '8px' }}>
                    <Typography variant="caption" color="black" noWrap>
                      {time}
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            })}
            {emptyRows > 0 &&
              Array.from(Array(emptyRows)).map((_, i) => (
                <TableRow key={`empty-${i}`} sx={{ height: `${100 / rowsPerPage}%` }}>
                  <TableCell colSpan={5} sx={{ padding: '8px' }} />
                </TableRow>
              ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TablePagination
                labelRowsPerPage=""
                rowsPerPageOptions={[]}
                count={inboxtabledata.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={() => {}}
                ActionsComponent={TablePaginationActions}
              />
            </TableRow>
          </TableFooter>
        </Table>
      </Box>
    </TableContainer>
  );
};

export default Messagetableset;