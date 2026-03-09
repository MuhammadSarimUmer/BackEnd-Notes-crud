const express = require('express')

const router = express.Router()

router.post('/create-note', authMiddleware, postController.createNote)
router.get('/notes', authMiddleware, postController.getAllNotes)
router.get('/note/:id', authMiddleware, postController.getNoteById)
router.delete('/note/:id', authMiddleware, postController.deleteNote)
router.patch('/note/:id', authMiddleware, postController.updateNote)



module.exports = router