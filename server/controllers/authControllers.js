const User = require('../models/User');
const bcrypt = require('bcryptjs')
const generateToken = require('../utils/generateToken');



const register = async(req, res) => {
    try{
        const {name, email, password} = req.body;

        const existingUser =  await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: 'user already exists'})
        } 

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email, 
            password: hashPassword
        });

        const userToken = generateToken(user._id)

        res.status(201).json({
            _id: user_id,
            name: user.name,
            email: user.email,
            token: userToken
        })
    } catch(error){
        res.status(500).json({error: error.message})
    }
}


const login = async(req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json(message, "invalid credentials");
        }
        const isMatch = await bcrypt.compared(password, user.password)
        if(!isMatch){
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = generateToken(user._id)

        res.json({
            token,
            user:{
                id: user._id,
                name: user.name,
                email: user.email 
            }   
        });

    } catch(error){
        res.status(500).json({error: error.message})
    }
}


const getUserProfile = async(req, res) =>{
    const user = await User.findById(req.user.id).select('-password')

    if(user){
        res.json(user)
    } else{
        res.status(404).json({message: 'user not found'})
    }
}
module.exports = {register, login, getUserProfile}