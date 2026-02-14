const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Borrow a book
exports.borrowBook = async (req, res) => {
    const { member_id, book_id } = req.body;

    try {
        // Start a transaction
        const result = await prisma.$transaction(async (prisma) => {
            // Check if the book is available
            const book = await prisma.book.findUnique({
                where: { book_id: parseInt(book_id) },
            });

            if (!book) {
                throw new Error('Book not found');
            }

            if (book.status !== 'available') {
                throw new Error('Book is already borrowed');
            }

            // Create borrowing record
            const borrowing = await prisma.borrowing.create({
                data: {
                    member_id: parseInt(member_id),
                    book_id: parseInt(book_id),
                    borrow_date: new Date(),
                },
            });

            // Update book status to borrowed
            await prisma.book.update({
                where: { book_id: parseInt(book_id) },
                data: { status: 'borrowed' },
            });

            return borrowing;
        });

        res.status(201).json({ message: 'Book borrowed successfully', borrowing: result });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Return a book
exports.returnBook = async (req, res) => {
    const { member_id, book_id } = req.body;

    try {
        const result = await prisma.$transaction(async (prisma) => {
            // Find the active borrowing record
            const borrowing = await prisma.borrowing.findFirst({
                where: {
                    member_id: parseInt(member_id),
                    book_id: parseInt(book_id),
                    return_date: null // Only find active borrowings
                }
            });

            if (!borrowing) {
                throw new Error('Borrowing record not found or book already returned');
            }

            // Update borrowing record with return date
            const updatedBorrowing = await prisma.borrowing.update({
                where: { borrow_id: borrowing.borrow_id },
                data: { return_date: new Date() }
            });

            // Update book status to available
            await prisma.book.update({
                where: { book_id: parseInt(book_id) },
                data: { status: 'available' }
            });

            return updatedBorrowing;
        });

        res.json({ message: 'Book returned successfully', borrowing: result });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get borrowing history (optional)
exports.getBorrowingHistory = async (req, res) => {
    try {
        const { member_id } = req.query;
        const where = {};
        if (member_id) {
            where.member_id = parseInt(member_id);
        }

        const history = await prisma.borrowing.findMany({
            where: where,
            include: {
                book: true,
                member: true
            },
            orderBy: {
                borrow_date: 'desc'
            }
        });
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
