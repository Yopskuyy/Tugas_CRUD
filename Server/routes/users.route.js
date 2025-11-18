const express = require('express');
const router = express.Router();
const db = require('../models'); 

// GET ALL USERS
router.get('/', async (req, res) => {
  try {
    const users = await db.Users.findAll({
      include: [{ model: db.Posts, as: 'posts' }] 
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE USER
router.post('/', async (req, res) => {
  try {
    const { name, email } = req.body;
    const newUser = await db.Users.create({ name, email });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// === TAMBAHAN BARU: UPDATE USER ===
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;
    
    // Update data berdasarkan ID
    await db.Users.update({ name, email }, { where: { id } });
    
    res.json({ message: "User berhasil diupdate" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// === TAMBAHAN BARU: DELETE USER ===
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Hapus data berdasarkan ID
    const deleted = await db.Users.destroy({ where: { id } });
    
    if (deleted) {
      res.json({ message: "User berhasil dihapus" });
    } else {
      res.status(404).json({ message: "User tidak ditemukan" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;