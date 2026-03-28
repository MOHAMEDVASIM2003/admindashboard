import React, { useState } from 'react';
import { Box, Card } from '@mui/material';

const allRows = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', joined: '2023-01-10', status: 'active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', joined: '2023-03-22', status: 'active' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', joined: '2023-05-15', status: 'inactive' },
  { id: 4, name: 'David Lee', email: 'david@example.com', role: 'Editor', joined: '2023-06-01', status: 'active' },
  { id: 5, name: 'Eva Green', email: 'eva@example.com', role: 'Viewer', joined: '2023-07-18', status: 'pending' },
  { id: 6, name: 'Frank Brown', email: 'frank@example.com', role: 'Admin', joined: '2023-08-09', status: 'active' },
  { id: 7, name: 'Grace Kim', email: 'grace@example.com', role: 'Editor', joined: '2023-09-11', status: 'inactive' },
  { id: 8, name: 'Henry Ford', email: 'henry@example.com', role: 'Viewer', joined: '2023-10-25', status: 'active' },
  { id: 9, name: 'Isla Turner', email: 'isla@example.com', role: 'Editor', joined: '2023-11-03', status: 'pending' },
  { id: 10, name: 'Jack Stone', email: 'jack@example.com', role: 'Admin', joined: '2024-01-07', status: 'active' },
];

const statusStyle = {
  active: { bg: '#d1fae5', color: '#065f46' },
  inactive: { bg: '#f3f4f6', color: '#6b7280' },
  pending: { bg: '#fef3c7', color: '#92400e' },
};

const PAGE_SIZE = 5;

const Table = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({ key: 'id', dir: 'asc' });

  const filtered = allRows.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.email.toLowerCase().includes(search.toLowerCase()) ||
    r.role.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const v1 = a[sort.key], v2 = b[sort.key];
    return sort.dir === 'asc' ? (v1 > v2 ? 1 : -1) : (v1 < v2 ? 1 : -1);
  });

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const rows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (key) => setSort(s => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }));

  const headers = [
    { key: 'id', label: '#' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'joined', label: 'Joined' },
    { key: 'status', label: 'Status' },
  ];

  const handleExportCSV = () => {
    const csvHeaders = headers.map(h => h.label).join(',');
    const csvRows = sorted.map(row =>
      headers.map(h => {
        const val = String(row[h.key] ?? '');
        return val.includes(',') || val.includes('"') ? `"${val.replace(/"/g, '""')}"` : val;
      }).join(',')
    );
    const csvContent = [csvHeaders, ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'table-data.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>Table</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>User data with sort, search & pagination</p>

      {/* Search + Export */}
      <Box sx={{ display: 'flex', gap: '12px', mb: 2, flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <input
          value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search by name, email or role..."
          style={{ flex: 1, maxWidth: '360px', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
        />
        <button onClick={handleExportCSV} style={{ padding: '10px 20px', background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 500 }}>
          Export CSV
        </button>
      </Box>

      <Card sx={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
        <Box sx={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                {headers.map(h => (
                  <th key={h.key} onClick={() => toggleSort(h.key)} style={{
                    padding: '12px 16px', textAlign: 'left', color: '#6b7280', fontWeight: 600,
                    fontSize: '12px', borderBottom: '1px solid #e5e7eb', cursor: 'pointer', userSelect: 'none', whiteSpace: 'nowrap'
                  }}>
                    {h.label} {sort.key === h.key ? (sort.dir === 'asc' ? '↑' : '↓') : ''}
                  </th>
                ))}
                <th style={{ padding: '12px 16px', color: '#6b7280', fontWeight: 600, fontSize: '12px', borderBottom: '1px solid #e5e7eb' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                  <td style={{ padding: '12px 16px', color: '#9ca3af' }}>{row.id}</td>
                  <td style={{ padding: '12px 16px', color: '#111827', fontWeight: 500 }}>{row.name}</td>
                  <td style={{ padding: '12px 16px', color: '#6b7280' }}>{row.email}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '12px', background: '#dbeafe', color: '#1e40af', fontWeight: 500 }}>{row.role}</span>
                  </td>
                  <td style={{ padding: '12px 16px', color: '#6b7280' }}>{row.joined}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, background: statusStyle[row.status].bg, color: statusStyle[row.status].color, textTransform: 'capitalize' }}>{row.status}</span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <button style={{ border: 'none', background: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '13px', fontWeight: 500, marginRight: '8px' }}>Edit</button>
                    <button style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '13px', fontWeight: 500 }}>Delete</button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={7} style={{ padding: '24px', textAlign: 'center', color: '#9ca3af' }}>No results found</td></tr>
              )}
            </tbody>
          </table>
        </Box>

        {/* Pagination */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderTop: '1px solid #f3f4f6', flexWrap: 'wrap', gap: '8px' }}>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>Showing {Math.min((page-1)*PAGE_SIZE+1, sorted.length)}–{Math.min(page*PAGE_SIZE, sorted.length)} of {sorted.length}</p>
          <Box sx={{ display: 'flex', gap: '4px' }}>
            <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
              style={{ padding: '6px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', cursor: page === 1 ? 'default' : 'pointer', background: '#fff', color: page === 1 ? '#d1d5db' : '#374151', fontSize: '13px' }}>Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i+1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                style={{ padding: '6px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', cursor: 'pointer', background: p === page ? '#3b82f6' : '#fff', color: p === page ? '#fff' : '#374151', fontSize: '13px', fontWeight: p === page ? 600 : 400 }}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}
              style={{ padding: '6px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', cursor: page === totalPages ? 'default' : 'pointer', background: '#fff', color: page === totalPages ? '#d1d5db' : '#374151', fontSize: '13px' }}>Next</button>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

export default Table;
