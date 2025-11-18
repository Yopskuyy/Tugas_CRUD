const express = require('express');
const router = express.Router();
const db = require('../models');

// GET ALL POSTS
router.get('/', async (req, res) => {
  try {
    const posts = await db.Posts.findAll({
      // Pastikan 'as: user' sesuai dengan perbaikan kita sebelumnya
      include: [{ model: db.Users, as: 'user', attributes: ['name'] }]
    });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE POST
router.post('/', async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    const newPost = await db.Posts.create({ title, content, userId });
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// === TAMBAHAN BARU: UPDATE POST ===
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, userId } = req.body;
    
    await db.Posts.update({ title, content, userId }, { where: { id } });
    
    res.json({ message: "Post berhasil diupdate" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// === TAMBAHAN BARU: DELETE POST ===
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleted = await db.Posts.destroy({ where: { id } });
    
    if (deleted) {
      res.json({ message: "Post berhasil dihapus" });
    } else {
      res.status(404).json({ message: "Post tidak ditemukan" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;