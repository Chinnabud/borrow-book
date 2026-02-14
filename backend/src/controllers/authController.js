const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { username, password, full_name, role } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await prisma.member.create({
            data: {
                username,
                password: hashedPassword,
                full_name,
                role: role || 'user',
            },
        });
        res.status(201).json({ message: 'User registered successfully', user: { id: user.member_id, username: user.username, role: user.role } });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await prisma.member.findUnique({ where: { username } });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: user.member_id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });

        res.json({ message: 'Login successful', token, user: { id: user.member_id, username: user.username, role: user.role, full_name: user.full_name } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
