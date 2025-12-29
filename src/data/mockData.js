export const mockBooks = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', status: 'Available' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', status: 'Available' },
  { id: 3, title: '1984', author: 'George Orwell', category: 'Dystopian', status: 'Issued' },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romance', status: 'Available' },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Fiction', status: 'Available' },
];

export const mockUsers = [
  { id: 1, username: 'admin', email: 'admin@library.com', password: 'password', role: 'Admin' },
  { id: 2, username: 'student1', email: 'student1@library.com', password: 'password', role: 'Student' },
  { id: 3, username: 'student2', email: 'student2@library.com', password: 'password', role: 'Student' },
];

export const mockTransactions = [
  { id: 1, bookId: 3, userId: 2, issueDate: '2023-10-01', status: 'Issued' },
];
