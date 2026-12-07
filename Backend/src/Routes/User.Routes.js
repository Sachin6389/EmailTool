import{Router}  from 'express'
import { verifyjwt } from '../Middleware/auth.middleware.js'
import {registerUser,loginuser, LogoutUser,refreshAccessToken,changePassword, } from '../Controlers/User.Controler.js'
const Userrouter= Router()
Userrouter.route("/register").post(
    registerUser
)
Userrouter.route("/login").post(loginuser)
Userrouter.route("/logout").post(verifyjwt,LogoutUser)
Userrouter.route("/refresh_token").post(refreshAccessToken)
Userrouter.route("/changed-password").post(verifyjwt,changePassword)
export default Userrouter