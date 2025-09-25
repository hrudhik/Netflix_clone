
import React, { useState } from 'react'
import "./Login.css"
import logo from '../../assets/logo.png'
import { Login,signUp } from '../../firebase'

const login  = () => {
  const [SignUp,setSignUp]=useState("Sign In")
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const userAuth=(event)=>{
    event.preventDefault()
    if(SignUp==='Sign In'){
      Login(email,password)
    }else{
      signUp(name,email,password)
    }
  }

  return (
    <div className='login'>
      <img src={logo} className='login-logo'alt="" />
      <div className="login-form">
        <h1>{SignUp}</h1>
        <form >
          {SignUp==='Sign Up'?<input type="text" value={name} onChange={(event)=>setName(event.target.value)} placeholder='Your Name'/>:<></>}
          
          <input type="email" 
          value={email} 
          onChange={(e)=>setEmail(e.target.value)} 
          placeholder='Your Email'/>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='Password'/>
          <button onClick={userAuth} type='submit'>{SignUp} </button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remeber me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {SignUp==="Sign In"?<p>New to Netflix?<span onClick={()=>setSignUp("Sign Up")}>Sign Up Now</span></p>
          :<p>Already have Account?<span onClick={()=>setSignUp("Sign In")}>Sign In Now</span></p>}
          
          
        </div>
      </div>
    </div>
  )
}

export default login 
