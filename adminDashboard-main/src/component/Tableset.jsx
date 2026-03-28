import React, { useEffect, useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box
} from '@mui/material';
import { TableVirtuoso } from 'react-virtuoso';
import { motion } from 'framer-motion';

const columns = [
    { width: 50, label: 'ID', dataKey: 'order_id' },
    { width: 120, label: 'Name', dataKey: 'buyer_name' },
    { width: 220, label: 'Address', dataKey: 'buyer_address' },
    { width: 100, label: 'Date', dataKey: 'date' },
    { width: 120, label: 'Type', dataKey: 'buy_product_type' },
    { width: 80, label: 'Status', dataKey: 'status' },
];

const VirtuosoTableComponents = {
    Scroller: React.forwardRef((props, ref) => (
        <TableContainer
            component={Paper}
            ref={ref}
            {...props}
            sx={{
                maxHeight: '500px',
                backgroundColor: '#F5F6FA',
                overflow: 'auto',
                borderRadius: '10px',
                '&::-webkit-scrollbar': { display: 'none' },
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
            }}
        />
    )),
    Table: (props) => (
        <Table
            {...props}
            sx={{ borderCollapse: 'separate', tableLayout: 'fixed' }}
        />
    ),
    TableHead: React.forwardRef((props, ref) => (
        <TableHead {...props} ref={ref} />
    )),
    TableRow: (props) => (
        <TableRow
            {...props}
            sx={{
                borderBottom: '1px solid #ddd',
                background: '#F5F6FA',
            }}
        />
    ),
    TableCell: (props) => (
        <TableCell
            {...props}
            sx={{ padding: '8px', height: '40px' }}
        />
    ),
    TableBody: React.forwardRef((props, ref) => <TableBody {...props} ref={ref} />),
};

function fixedHeaderContent() {
    return (
        <TableRow>
            {columns.map((column) => (
                <TableCell
                    key={column.dataKey}
                    variant="head"
                    style={{ width: column.width }}
                    sx={{
                        backgroundColor: '#7A7F9A',
                        fontWeight: 'bold',
                        textAlign: 'start',
                        color: '#4B4B4B',
                    }}
                >
                    {column.label}
                </TableCell>
            ))}
        </TableRow>
    );
}

function rowContent(index, row) {
    return (
        <>
            {columns.map((column) => {
                let cellColor;

                if (column.dataKey === 'status') {
                    switch (row.status) {
                        case 'completed':
                            cellColor = 'success.main';
                            break;
                        case 'pending':
                            cellColor = 'warning.main';
                            break;
                        case 'Rejected':
                            cellColor = 'error.main';
                            break;
                        default:
                            cellColor = 'text.secondary';
                    }
                }

                const getCellStyle = (dataKey) => {
                    switch (dataKey) {
                        case 'buyer_name':
                            return {
                                fontWeight: 'bold',
                                fontSize: '14px',
                                color: '#7A7F9A',
                            };
                        case 'buy_product_type':
                            return {
                                fontSize: '16px',
                                color: '#7A7F9A',
                                fontWeight: 'bold'
                            };
                        default:
                            return {};
                    }
                };

                return (
                    <TableCell key={column.dataKey}>
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.03 }}
                        >
                            <Box
                                sx={{
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    color: column.dataKey === 'status' ? cellColor : 'inherit',
                                    ...getCellStyle(column.dataKey),
                                }}
                            >
                                {row[column.dataKey]}
                            </Box>
                        </motion.div>
                    </TableCell>
                );
            })}
        </>
    );
}

function Tableset({ tablecontent }) {
    const [rows, setRows] = useState([]);

    useEffect(() => {
        setRows(tablecontent);
    }, [tablecontent]);

    return (
        <Paper
            sx={{
                height: 500,
                width: '100%',
                overflow: 'hidden',
                '&::-webkit-scrollbar': { display: 'none' },
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
            }}
        >
            <TableVirtuoso
                data={rows}
                components={VirtuosoTableComponents}
                fixedHeaderContent={fixedHeaderContent}
                itemContent={rowContent}
            />
        </Paper>
    );
}

export default Tableset;
