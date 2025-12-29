import React from 'react';
import Grid from '@mui/material/Grid';
import { useApp } from '../context/AppContext';
import StatsCard from '../components/StatsCard';
import BookIcon from '@mui/icons-material/Book';
import PeopleIcon from '@mui/icons-material/People';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';

const Dashboard = () => {
    const { books, users, transactions } = useApp();

    const totalBooks = books.length;
    const issuedBooks = books.filter((b) => b.status === 'Issued').length;
    const availableBooks = books.filter((b) => b.status === 'Available').length;
    const totalUsers = users.length;

    return (
        <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
                <StatsCard
                    title="Total Books"
                    value={totalBooks}
                    icon={<LibraryBooksIcon />}
                    color="primary.main"
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatsCard
                    title="Issued Books"
                    value={issuedBooks}
                    icon={<AssignmentTurnedInIcon />}
                    color="warning.main"
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatsCard
                    title="Available Books"
                    value={availableBooks}
                    icon={<BookIcon />}
                    color="success.main"
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <StatsCard
                    title="Total Users"
                    value={totalUsers}
                    icon={<PeopleIcon />}
                    color="secondary.main"
                />
            </Grid>
        </Grid>
    );
};

export default Dashboard;
