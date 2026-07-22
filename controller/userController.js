const UserModel = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// register
exports.register = async (req, res) => {
    const { username, email, password, role } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({ error: 'All fields are required.' })
    }

    let emailExists = await UserModel.findOne({ email })
    if (emailExists) {
        return res.status(400).json({ error: 'Email already registered.' })
    }

    let salt = await bcrypt.genSalt(10)
    let hashedPassword = await bcrypt.hash(password, salt)

    let userToRegister = await UserModel.create({
        username,
        email,
        password: hashedPassword,
        role: role == 1 ? 1 : 0
    })

    if (!userToRegister) {
        return res.status(400).json({ error: 'Something went wrong.' })
    }

    res.send({ message: 'User registered successfully.' })
}

// login
exports.login = async (req, res) => {
    const { email, password } = req.body

    let user = await UserModel.findOne({ email })
    if (!user) {
        return res.status(400).json({ error: 'Email not registered' })
    }

    let passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
        return res.status(401).json({ error: 'Email and Password do not match.' })
    }

    let token = jwt.sign(
        { _id: user._id, email, username: user.username, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    )

    res.send({
        token,
        user: { _id: user._id, username: user.username, email, role: user.role },
        message: 'Logged in successfully.'
    })
}

exports.profile = async (req, res) => {
    res.send(req.user)
}
