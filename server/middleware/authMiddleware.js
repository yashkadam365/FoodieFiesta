// server/middleware/authMiddleware.js (FIXED)

import User from "../models/User.js"

// FIX: The function signature must be (req, res, next)
export const authUser = async (req, res, next)=>{
    try {
        // req is now correctly defined
        const {userId} = req.auth() 
        
        if(!userId){
            // res is now correctly defined
            return res.status(401).json({success:false, message: "Not authorised: Missing User ID"})
        }

        let user = await User.findById(userId)
        if(!user){
            return res.status(404).json({success:false, message: "Not Authorised: User not found in DB"})
        }

        // --- Role Logic (assuming you uncommented this later) ---
        /*
        const ownerEmail = process.env.ADMIN_EMAIL
        const newRole = ownerEmail && user.email === ownerEmail ? "owner" : "user"

        if(user.role !== newRole){
            user = await User.findByIdAndUpdate(userId, {role: newRole}, {new: true})
        }
        */
        
        req.user = user
        next()

    } catch (error) {
        console.error("Auth Middleware Crash:", error)
        // Ensure you return a status code in the catch block
        return res.status(500).json({success:false, message: error.message}) 
    }
}

export default authUser