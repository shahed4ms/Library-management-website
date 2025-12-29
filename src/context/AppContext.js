import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockBooks, mockUsers, mockTransactions } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [books, setBooks] = useState(mockBooks);
    // eslint-disable-next-line
    const [users, setUsers] = useState(mockUsers);
    const [transactions, setTransactions] = useState(mockTransactions);

    const addBook = (book) => {
        setBooks([...books, { ...book, id: books.length + 1, status: 'Available' }]);
    };

    const updateBook = (updatedBook) => {
        setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
    };

    const deleteBook = (id) => {
        setBooks(books.filter((b) => b.id !== id));
    };

    const issueBook = (bookId, userId, issueDate) => {
        // Update book status
        setBooks(
            books.map((b) =>
                b.id === bookId ? { ...b, status: 'Issued' } : b
            )
        );
        // Add transaction
        setTransactions([
            ...transactions,
            {
                id: transactions.length + 1,
                bookId,
                userId,
                issueDate,
                status: 'Issued',
            },
        ]);
    };

    const returnBook = (transactionId) => {
        const transaction = transactions.find((t) => t.id === transactionId);
        if (!transaction) return;

        // Update transaction status
        setTransactions(
            transactions.map(t => t.id === transactionId ? { ...t, status: 'Returned' } : t)
        );

        // Update book status
        setBooks(
            books.map((b) =>
                b.id === transaction.bookId ? { ...b, status: 'Available' } : b
            )
        );
    };

    return (
        <AppContext.Provider
            value={{
                books,
                users,
                transactions,
                addBook,
                updateBook,
                deleteBook,
                issueBook,
                returnBook,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
