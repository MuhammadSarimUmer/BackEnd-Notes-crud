const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userModel = require('../models/user.model')

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body
        const existingUser = await userModel.findOne({ username })
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await userModel.create({
            username,
            email,
            password: hashedPassword
        })
        res.status(201).json({ message: "User created successfully", user })
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

async function loginUser(req, res) {
    try {
        const { username, password } = req.body
        const user = await userModel.findOne({ username })
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" })
        }
        const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET)
        res.status(200).json({ message: "Login successful", token })
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

function logoutUser(req, res) {
    try {
        res.clearCookie('token')
        res.status(200).json({ message: "Logged out successfully" })
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { registerUser, loginUser, logoutUser }    