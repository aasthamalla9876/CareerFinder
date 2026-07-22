const UserModel = require('../models/userModel')
const jwt = require('jsonwebtoken')

exports.isLoggedIn = async (req, res, next) => {
    try {
        let token = req.headers['authorization']?.toString().split(' ')[1]
        if (!token) {
            return res.status(401).json({ error: 'No authorization token found.' })
        }

        let decoded = jwt.verify(token, process.env.JWT_SECRET)
        let user = await UserModel.findById(decoded._id).select('-password')

        if (!user) {
            return res.status(401).json({ error: 'Invalid User' })
        }

        req.user = user
        next()
    }
    catch (err) {
        return res.status(401).json({ error: 'Invalid token' })
    }
}

exports.isAdmin = async (req, res, next) => {
    if (!req.user || req.user.role != 1) {
        return res.status(403).json({ error: 'You must be admin to access this resource' })
    }

    next()
}
