// import User from "../models/User.js";
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';



// //Register User: /api/user/register
// export const register = async(req, res)=>{
//     try {
//        const {name, email, password} = req.body;
//        if(!name || !email || !password){
//         return res.json({success: false, message: 'Missing Details'})
//     }
//     const existingUser = await User.findOne({email})
//     if(existingUser)
//         return res.json({success: false, message: 'User already exists'})
//     const hashedPassword = await bcrypt.hash(password,10)

//     const user= await User.create({name, email, password: hashedPassword})

//     const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn:'7d'} );

//     res.cookie('token', token, {
//         httpOnly: true,  //Prevent Javascript to access cookie
//         secure: process.env.NODE_ENV === 'production', //Use secure cookies in production
//         sameSite: process.env.NODE_ENV ==='production' ? 'none' : 'strict', //CSRF protection
//         maxAge: 7*24*60*60*1000, //cookie expiration time
//     })

//     return res.json({success: true, user: {email: user.email, name: user.name}})

//     } catch (error) {
//         console.log(error.message);
//         res.json({success: false, message: error.message})
//     }
// }

// //Login User : /api/uer/login
// export const login = async (req, res)=>{
// try {
//     const {email, password} =req.body;

//     if(!email || !password)
//         return res.json({success: false, message: 'Email and password are required'});
//     const user = await User.findOne({email});
//     if(!user){
//         return res.json({success: false, message: 'Invalid email or Password'});

//     }
//     const isMatch = await  bcrypt.compare(password,user.password)
// if(!isMatch)
//     return res.json({success: false, message: 'Invalid email or password'});

// const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn:'7d'} );

// res.cookie('token', token, {
//     httpOnly: true,  
//     secure: process.env.NODE_ENV === 'production', 
//     sameSite: process.env.NODE_ENV ==='production' ? 'none' : 'strict', 
//     maxAge: 7*24*60*60*1000, 
// })

// return res.json({success: true, user: {email: user.email, name: user.name}})

// } catch (error){
//     console.log(error.message);
//     res.json({success: false, message: error.message})
// }
//  }


//  //cheeck Auth: /api/user/is-auth
//  export const isAuth = async (req, res)=>{
//     try {
//         const userId = req.userId;

//         // const {userId} =req.body;
//         const user = await User.findById(userId).select("-password")
// return  res.json({success: true, user})

//     } catch (error) {
//         console.log(error.message);
//         res.json({success: false, message: error.message})
//     }
//  }

//  //logout user : /api/user/logout

//  export const logout = async (req,res)=>{
//     try{
//         res.clearCookie('token',{
//             httpOnly:true,
//             secure: process.env.NODE_ENV ==='production',
//         sameSite: process.env.NODE_ENV ==='production' ? 'none' : 'strict' ,
//            });
//            return res.json({success: true, message: "Logged Out"})
//     } catch(error){
//         console.log(error.message);
//         res.json({success: false, message: error.message})
//     }
//  }

import User from "../models/User.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Order from '../models/Order.js';        
import Product from '../models/Product.js';     
import { generateSalt, hashPassword, verifyPassword } from "../middleware/authUtils.js";




// Register User: /api/user/register
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.json({ success: false, message: 'Missing Details' });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser)
            return res.json({ success: false, message: 'User already exists' });

        // Replace bcrypt with custom hashing
        const salt = generateSalt();
        const hashedPassword = hashPassword(password, salt); // Uses default 1000 iterations

        const user = await User.create({ name, email, password: hashedPassword });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.json({ success: true, user: { email: user.email, name: user.name } });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// Login User: /api/user/login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.json({ success: false, message: 'Email and password are required' });

        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'Invalid email or Password' });
        }

        // Replace bcrypt with custom verification
        const isMatch = verifyPassword(password, user.password);
        if (!isMatch)
            return res.json({ success: false, message: 'Invalid email or password' });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.json({ success: true, user: { email: user.email, name: user.name }, message: "Login successful" });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};
// Check Auth: /api/user/is-auth
export const isAuth = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId).select("-password");
        return res.json({ success: true, user });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};

// Logout User: /api/user/logout
export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });
        return res.json({ success: true, message: "Logged Out" });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};

//  GET Purchased Products (for recommendation): /api/user/recommendations
export const getPurchasedProducts = async (req, res) => {
    try {
        const userId = req.userId;
        const orders = await Order.find({ userId }).populate('items.product');

        const purchasedProducts = [];

        orders.forEach(order => {
            order.items.forEach(item => {
                if (item.product && !purchasedProducts.find(p => p._id.equals(item.product._id))) {
                    purchasedProducts.push(item.product);
                }
            });
        });

        res.json({ success: true, products: purchasedProducts });
    } catch (error) {
        console.error('Error fetching purchased products:', error);
        res.status(500).json({ success: false, message: "Failed to load purchased products." });
    }
};
