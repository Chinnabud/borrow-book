const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all books
exports.getAllBooks = async (req, res) => {
    try {
        const books = await prisma.book.findMany();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get a single book by ID
exports.getBookById = async (req, res) => {
    try {
        const book = await prisma.book.findUnique({
            where: { book_id: parseInt(req.params.id) },
        });
        if (!book) return res.status(404).json({ error: 'Book not found' });
        res.json(book);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create a new book
exports.createBook = async (req, res) => {
    const { title, author, status } = req.body;
    try {
        const newBook = await prisma.book.create({
            data: {
                title,
                author,
                status: status || 'available',
            },
        });
        res.status(201).json(newBook);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update a book by ID
exports.updateBook = async (req, res) => {
    const { title, author, status } = req.body;
    try {
        const updatedBook = await prisma.book.update({
            where: { book_id: parseInt(req.params.id) },
            data: {
                title,
                author,
                status,
            },
        });
        res.json(updatedBook);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete a book by ID
exports.deleteBook = async (req, res) => {
    try {
        await prisma.book.delete({
            where: { book_id: parseInt(req.params.id) },
        });
        res.json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
