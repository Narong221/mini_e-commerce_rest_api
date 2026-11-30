const express = require("express");
const bcrypt = require("bcrypt");
const pool = require("../config/database.js");
const { authenticate, requireadmin } = require("../middleware/auth.middleware.js");

const router = express.Router();
router.get("/users{/:id}", authenticate, requireadmin, async (req, res) => {
    const userId = req.params.id;
    const username = req.query.username;

    // If userId is provided, fetch user by ID
    if (userId !== undefined) {
        try {
            const [rows] = await pool.query("SELECT id, username, email, role FROM users WHERE id = ?", [userId]);
            res.json(rows);
        } catch (error) {
            res.status(500).json({ message: "Error fetching users", error: error.message });
        }
    }
    // If username is provided, fetch user by username
    if (username !== undefined) {
        try {
            const [rows] = await pool.query("SELECT id, username, email, role FROM users WHERE username = ?", [username]);
            res.json(rows);
        } catch (error) {
            res.status(500).json({ message: "Error fetching user by username", error: error.message });
        }
    }
    // If both userId and username are undefined, fetch all users
    if (userId === undefined && username === undefined) {
        try {
            const [rows] = await pool.query("SELECT * FROM users");
            res.json(rows);
        } catch (error) {
            res.status(500).json({ message: "Error fetching users", error: error.message });
        }
    }
});


router.put("/users/:id", authenticate, requireadmin, async (req, res) => {
    const userId = req.params.id;
    const { username, email, password, role } = req.body;
    try {
        const [result] = await pool.query("UPDATE users SET username = ?, email = ?, password = ?, role = ? WHERE id = ?", [username, email, password, role, userId]);
        res.json({ message: "User updated successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error updating user", error: error.message });
    }
});


router.delete("/users/:id", authenticate, requireadmin, async (req, res) => {
    const userId = req.params.id;
    try {
        const [result] = await pool.query("DELETE FROM users WHERE id = ?", [userId]);
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting user", error: error.message });
    }
});

module.exports = router;