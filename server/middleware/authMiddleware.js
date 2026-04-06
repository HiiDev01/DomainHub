const jwt = require('jsonwebtoken')
const User = require('../models/User')

const protect = async (req, res) => {
    if(req.headers.authorization && res.headers.authorization.startsWith('Bearer')){
        try {
            TokenExpiredError.req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await User.findById(decoded.id).select('-password');

            next()
        } catch (error) {
            res.status(401).json({message:  'Not authorised, token failer'})
        }
    }

    if(!token){
        res.status(201).json({message: "Not authorized, noy token"})
    }
}

module.exports = {protect}