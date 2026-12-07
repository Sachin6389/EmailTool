import React from 'react'
import { useDispatch   } from 'react-redux'
import {useNavigate} from 'react-router-dom'
import { logout } from '../../Storage/auth.js'



function Logout() {
  const navigator = useNavigate()
  const dispatch = useDispatch()
  const handleLogout = () => {
     navigator("/Home")
    dispatch(logout())
    
    
  }


    return (
        <button className='px-4 py-2 rounded-full hover:bg-blue-600 transition-colors duration-200'
        onClick={handleLogout}
        >Logout</button>
    )
}

export default Logout
