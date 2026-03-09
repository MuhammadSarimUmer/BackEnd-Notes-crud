const noteModel = require('../models/note.model')


async function createNote(req, res) {
    try {
        const { title, content } = req.body
        const note = await noteModel.create({
            title,
            content,
            user: req.user.id
        })
        res.status(201).json(note)
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function getAllNotes(req, res) {
    try {
        const notes = await noteModel.find({ user: req.user.id }).sort({ createdAt: -1 })
        res.status(200).json(notes)
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function getNoteById(req, res) {
    try {
        const note = await noteModel.findById(req.params.id)
        if (!note) return res.status(404).json({ message: "Note not found" })
        if (note.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" })
        }
        res.status(200).json(note)
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function deleteNote(req, res) {
    try {
        const note = await noteModel.findById(req.params.id)
        if (!note) return res.status(404).json({ message: "Note not found" })
        if (note.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" })
        }
        await noteModel.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: "Note deleted" })
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function updateNote(req, res) {
    try {
        const note = await noteModel.findById(req.params.id)
        if (!note) return res.status(404).json({ message: "Note not found" })
        if (note.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" })
        }
        const updated = await noteModel.findByIdAndUpdate(
            req.params.id,
            { title: req.body.title, content: req.body.content },
            { new: true }
        )
        res.status(200).json(updated)
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { createNote, getAllNotes, getNoteById, deleteNote, updateNote }