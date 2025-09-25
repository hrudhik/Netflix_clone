import React, { useEffect, useRef } from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.png"
import Search from "../../assets/search_icon.svg"
import bellicon from "../../assets/bell_icon.svg"
import profileicon from '../../assets/profile_img.png'
import createicon from '../../assets/caret_icon.svg'
import { logOut } from '../../firebase'

const Navbar = () => {

  const navRef=useRef()

  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY >=80){
        navRef.current.classList.add('nav-dark')
      }else{
        navRef.current.classList.remove('nav-dark')
      }
    })
  },[])

  return (
    <div ref={navRef} className='navbar'>
      <div className="navbar-left">
        <img src={logo} alt="Netflix Logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse By Language</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={Search} alt="search icon logo " className='icon'/>
        <p>Children</p>
        <img src={bellicon} alt="bell icon" className='icon'/>
        <div className="navbar-profile">
          <img src={profileicon} alt="profile" className='profile'/>
          <img src={createicon} alt="createicon" />
          <div className="dropdown">
            <p onClick={()=>{logOut()}}>Sign Out</p>
            </div> 
        </div>
      </div>
    </div>
  )
}

export default Navbar
