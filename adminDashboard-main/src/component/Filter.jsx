import React, { useState, useEffect } from 'react';
import {
    Box, Chip, TextField,
    Button, Modal, Typography
} from '@mui/material';
import ficon from '../Assets/filter.png';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import RefreshIcon from '@mui/icons-material/Refresh';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const Filter = (props) => {
    const { settablecontent, orderdetail } = props;

    const [date, setdate] = useState(null);
    const [ordertype, setordertype] = useState([]);
    const [status, setstatus] = useState([]);
    const [openOrderType, setOpenOrderType] = useState(false);
    const [openStatus, setOpenStatus] = useState(false);
    const [openDate, setOpenDate] = useState(false);

    const flattened = orderdetail;

    const product = ['digital product', 'mobile', 'fashion'];
    const stat = ['Rejected', 'completed', 'pending', 'ongoing'];

    const handleChipClick = (item) => {
        setordertype((prev) =>
            prev.includes(item) ? prev.filter(val => val !== item) : [...prev, item]
        );
    };

    const handlereset = () => {
        setdate(null);
        setordertype([]);
        setstatus([]);
    };

    useEffect(() => {
        let filtered = flattened;

        if (date) {
            filtered = filtered.filter(item => item.date === date);
        }

        if (ordertype.length > 0) {
            filtered = filtered.filter(item => ordertype.includes(item.buy_product_type));
        }

        if (status.length > 0) {
            filtered = filtered.filter(item => status.includes(item.status));
        }

        settablecontent(filtered);
        console.log(filtered, 'Filtered Table Content');
    }, [date, ordertype, status, flattened, settablecontent]);

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'row',
                width: 'fit-content',
                height: '100%',
                alignItems: 'center',
                bgcolor: '#f5f7fa',
                borderRadius: '10px',
            }}
        >
            {/* Filter Icon */}
            <Box sx={{ display: 'flex', height: '100%', width: '50px', alignItems: 'center', justifyContent: 'center', px: 1 }}>
                <Box
                    component="img"
                    src={ficon}
                    alt="Filter Icon"
                    sx={{ ml: '10px', width: '40px', height: '50px' }}
                />
            </Box>

            {/* Filter By Text */}
            <Typography sx={{ fontSize: '15px', fontWeight: 500, width: '15%', color: 'black' }}>
                Filter By
            </Typography>

            {/* Date Filter */}
            <Box
                onClick={() => setOpenDate(true)}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100px',
                    height: '100%',
                    border: '1px solid #e0e0e0',
                    px: 1,
                    cursor: 'pointer',
                    bgcolor: 'transparent',
                    fontSize: '12px'
                }}
            >
                <Typography sx={{ fontSize: '12px', color: openDate ? '#1976d2' : '#888' }}>
                    {date ? date : 'Date'}
                </Typography>
                <ArrowDropDownIcon sx={{ fontSize: 16, color: openDate ? '#1976d2' : '#888' }} />
            </Box>

            <Modal open={openDate} onClose={() => setOpenDate(false)}>
                <Box sx={{
                    width: 300,
                    height: 350,
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                    borderRadius: 2,
                    p: 4,
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}>
                    <Typography variant="h6">Select Date</Typography>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            label="Date"
                            value={date ? dayjs(date, 'D.M.YYYY') : null}
                            onChange={(newValue) => {
                                const formatted = newValue ? dayjs(newValue).format('D.M.YYYY') : null;
                                setdate(formatted);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    size="small"
                                    sx={{
                                        width: '100%',
                                        '& .MuiOutlinedInput-root': {
                                            height: '40px',
                                            borderRadius: '8px',
                                            '& fieldset': {
                                                borderColor: '#ccc',
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#888',
                                            },
                                            '&.Mui-focused fieldset': {
                                                borderColor: '#1976d2',
                                                borderWidth: '2px',
                                            },
                                        },
                                        '& .MuiSvgIcon-root': {
                                            fontSize: '18px',
                                            color: '#1976d2',
                                        },
                                        '& input': {
                                            fontSize: '14px',
                                        },
                                        '& label': {
                                            fontSize: '14px',
                                        },
                                    }}
                                />
                            )}
                        />
                    </LocalizationProvider>
                    <Box sx={{ flexGrow: 1 }} />
                    <Button
                        variant="contained"
                        onClick={() => setOpenDate(false)}
                        sx={{ alignSelf: 'center', mt: 2, px: 4 }}
                    >
                        Apply
                    </Button>
                </Box>
            </Modal>

            {/* Order Type Filter */}
            <Box
                onClick={() => setOpenOrderType(true)}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100px',
                    height: '100%',
                    borderRight: '1px solid #979797',
                    px: 1,
                    cursor: 'pointer',
                    bgcolor: 'transparent',
                    fontSize: '12px'
                }}
            >
                <Typography sx={{ fontSize: '12px', color: openOrderType ? '#1976d2' : '#888' }}>
                    Order Type
                </Typography>
                <ArrowDropDownIcon sx={{ fontSize: 16, color: openOrderType ? '#1976d2' : '#888' }} />
            </Box>

            <Modal open={openOrderType} onClose={() => setOpenOrderType(false)}>
                <Box sx={{
                    width: 300,
                    height: 250,
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                    borderRadius: 2,
                    p: 4,
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}>
                    <Typography variant="h6">Order Type</Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                        {product.map((item) => (
                            <Chip
                                key={item}
                                label={item}
                                onClick={() => handleChipClick(item)}
                                color={ordertype.includes(item) ? "primary" : "default"}
                                variant={ordertype.includes(item) ? "filled" : "outlined"}
                                sx={{ cursor: 'pointer', height: 36 }}
                            />
                        ))}
                    </Box>
                    <Typography sx={{ fontSize: 12, color: 'gray' }}>
                        *You can choose multiple Order types
                    </Typography>
                    <Box sx={{ flexGrow: 1 }} />
                    <Button
                        variant="contained"
                        onClick={() => setOpenOrderType(false)}
                        sx={{ alignSelf: 'center', mt: 2, px: 4 }}
                    >
                        Apply
                    </Button>
                </Box>
            </Modal>

            {/* Order Status Filter */}
            <Box
                onClick={() => setOpenStatus(true)}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100px',
                    height: '100%',
                    borderRight: '1px solid #979797',
                    bgcolor: 'transparent',
                    px: 1,
                    cursor: 'pointer',
                    fontSize: '12px'
                }}
            >
                <Typography sx={{ fontSize: '12px', color: openStatus ? '#1976d2' : '#888' }}>
                    Order Status
                </Typography>
                <ArrowDropDownIcon sx={{ fontSize: 16, color: openStatus ? '#1976d2' : '#888' }} />
            </Box>

            <Modal open={openStatus} onClose={() => setOpenStatus(false)}>
                <Box sx={{
                    width: 300,
                    height: 250,
                    bgcolor: 'background.paper',
                    boxShadow: 24,
                    borderRadius: 2,
                    p: 4,
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}>
                    <Typography variant="h6">Status</Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                        {stat.map((item) => (
                            <Chip
                                key={item}
                                label={item}
                                onClick={() =>
                                    setstatus((prev) =>
                                        prev.includes(item)
                                            ? prev.filter((val) => val !== item)
                                            : [...prev, item]
                                    )
                                }
                                color={status.includes(item) ? 'primary' : 'default'}
                                variant={status.includes(item) ? 'filled' : 'outlined'}
                                sx={{ cursor: 'pointer', height: 36 }}
                            />
                        ))}
                    </Box>
                    <Typography sx={{ fontSize: 12, color: 'gray' }}>
                        *You can choose multiple Status types
                    </Typography>
                    <Box sx={{ flexGrow: 1 }} />
                    <Button
                        variant="contained"
                        onClick={() => setOpenStatus(false)}
                        sx={{ alignSelf: 'center', mt: 2, px: 4 }}
                    >
                        Apply
                    </Button>
                </Box>
            </Modal>

            <Button
                startIcon={<RefreshIcon sx={{ fontSize: 14, color: '#f44336' }} />}
                onClick={handlereset}
                sx={{
                    color: '#f44336',
                    fontSize: '12px',
                    textTransform: 'none',
                    height: '100%',
                    width: '150px',
                    borderRight: '1px solid #979797',
                    '&:hover': {
                        bgcolor: 'rgba(244, 67, 54, 0.04)'
                    }
                }}
            >
                Reset Filter
            </Button>
        </Box>
    );
};

export default Filter;