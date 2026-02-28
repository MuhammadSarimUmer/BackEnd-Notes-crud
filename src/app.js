const express = require('express')
const noteModel = require('./models/note.model')
const app = express()

app.use(express.json())

app.post('/notes', async (req, res) => {

    const data = req.body
    const newnote = await noteModel.create({
        title: data.title,
        description: data.description,


    })

    res.status(201).json({

        message: "Note created Succesfully",
        creatednote: newnote

    })


})

app.get('/notes', async (req, res) => {
    const notes = await noteModel.find()

    res.status(200).json({

        message: "Notes Fetched Succesfully",
        notes: notes
    })



})

app.delete('/notes/:id', async (req, res) => {
    const id = req.params.id
    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({

        message: "Note Deleted Successfully"
    })




})

app.patch('/notes/:id', async (req, res) => {
    const id = req.params.id
    const data = req.body
    await noteModel.findOneAndUpdate({ _id: id }, {
        title: data.title,
        description: data.description


    }, {
        new: true
    })

    res.status(200).json({


        message: "Note Updates Successfully"
    })


})



module.exports = app