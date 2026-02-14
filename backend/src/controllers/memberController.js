const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all members
exports.getAllMembers = async (req, res) => {
    try {
        const members = await prisma.member.findMany();
        res.json(members);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get a single member by ID
exports.getMemberById = async (req, res) => {
    try {
        const member = await prisma.member.findUnique({
            where: { member_id: parseInt(req.params.id) },
        });
        if (!member) return res.status(404).json({ error: 'Member not found' });
        res.json(member);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update a member by ID
exports.updateMember = async (req, res) => {
    const { full_name, role } = req.body;
    try {
        const updatedMember = await prisma.member.update({
            where: { member_id: parseInt(req.params.id) },
            data: {
                full_name,
                role,
            },
        });
        res.json(updatedMember);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete a member by ID
exports.deleteMember = async (req, res) => {
    try {
        await prisma.member.delete({
            where: { member_id: parseInt(req.params.id) },
        });
        res.json({ message: 'Member deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
