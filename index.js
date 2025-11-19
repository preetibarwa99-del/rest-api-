const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());   // For JSON request body

// In-memory books array
let books = [
    { id: 1, title: "Book One", author: "Author A" },
    { id: 2, title: "Book Two", author: "Author B" }
];
let nextId = 3;

// ------------------------
// GET /books (Return all books)
// ------------------------
app.get('/books', (req, res) => {
    res.json(books);
});

// ------------------------
// POST /books (Add new book)
// ------------------------
app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ error: "Title and Author required" });
    }

    const newBook = { id: nextId++, title, author };
    books.push(newBook);

    res.status(201).json(newBook);
});

// ------------------------
// PUT /books/:id (Update book)
// ------------------------
app.put('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    const { title, author } = req.body;

    if (title) book.title = title;
    if (author) book.author = author;

    res.json(book);
});

// ------------------------
// DELETE /books/:id (Delete book)
// ------------------------
app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    const removed = books.splice(index, 1);
    res.json({ message: "Book deleted", book: removed[0] });
});

// ------------------------
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});