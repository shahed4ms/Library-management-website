import React, { useState } from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
    Button, TextField, Select, MenuItem, InputLabel, FormControl, Typography, Box, Grid
} from '@mui/material';
import { useApp } from '../context/AppContext';

const IssueReturn = () => {
    const { books, users, transactions, issueBook, returnBook } = useApp();

    const [issueData, setIssueData] = useState({
        bookId: '',
        userId: '',
        issueDate: new Date().toISOString().split('T')[0]
    });

    const handleIssue = () => {
        if (issueData.bookId && issueData.userId) {
            issueBook(issueData.bookId, issueData.userId, issueData.issueDate);
            setIssueData({ ...issueData, bookId: '', userId: '' });
        }
    };

    const availableBooks = books.filter(b => b.status === 'Available');

    return (
        <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom>Issue Book</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <FormControl fullWidth>
                            <InputLabel>Book</InputLabel>
                            <Select
                                value={issueData.bookId}
                                label="Book"
                                onChange={(e) => setIssueData({ ...issueData, bookId: e.target.value })}
                            >
                                {availableBooks.map(b => (
                                    <MenuItem key={b.id} value={b.id}>{b.title} (ID: {b.id})</MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <FormControl fullWidth>
                            <InputLabel>User</InputLabel>
                            <Select
                                value={issueData.userId}
                                label="User"
                                onChange={(e) => setIssueData({ ...issueData, userId: e.target.value })}
                            >
                                {users.map(u => (
                                    <MenuItem key={u.id} value={u.id}>{u.username} (ID: {u.id})</MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <TextField
                            label="Issue Date"
                            type="date"
                            fullWidth
                            InputLabelProps={{ shrink: true }}
                            value={issueData.issueDate}
                            onChange={(e) => setIssueData({ ...issueData, issueDate: e.target.value })}
                        />

                        <Button variant="contained" onClick={handleIssue} disabled={!issueData.bookId || !issueData.userId}>
                            Issue Book
                        </Button>
                    </Box>
                </Paper>
            </Grid>

            <Grid item xs={12} md={8}>
                <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>Issued Books</Typography>
                    <TableContainer>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Trans ID</TableCell>
                                    <TableCell>Book</TableCell>
                                    <TableCell>User</TableCell>
                                    <TableCell>Issue Date</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {transactions.map(t => {
                                    const book = books.find(b => b.id === t.bookId);
                                    const user = users.find(u => u.id === t.userId);
                                    return (
                                        <TableRow key={t.id}>
                                            <TableCell>{t.id}</TableCell>
                                            <TableCell>{book?.title}</TableCell>
                                            <TableCell>{user?.username}</TableCell>
                                            <TableCell>{t.issueDate}</TableCell>
                                            <TableCell>{t.status}</TableCell>
                                            <TableCell>
                                                {t.status === 'Issued' && (
                                                    <Button
                                                        size="small"
                                                        color="secondary"
                                                        variant="outlined"
                                                        onClick={() => returnBook(t.id)}
                                                    >
                                                        Return
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default IssueReturn;
