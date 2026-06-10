import { useState } from "react";
import "./login.css";
import authservice from "../services/authservice";
import { Link } from "react-router";


function Login() {

  const [name,setName]=useState('')

  const handlename=(event)=>{
    setName(event.target.value)
  }

  const [pass,setPass]=useState('')
    const handlepass=(event)=>{
    setPass(event.target.value)
  }


const handlesubmit = (event) => {
    event.preventDefault()
    console.log("Login button clicked");
    console.log("Username:", name);
    console.log("Password:", pass);

    authservice.login(name, pass);
}

  return (
    
    <div className="container">
      <div className="login-box">
        <h1>Login</h1>

        <input type="text" onChange={handlename} placeholder="Username" />

        <input type="password" onChange={handlepass} placeholder="Password" />

        <button onClick={handlesubmit} >Login</button>
        <p>
  Dont Have an Account??
{/* <a
  href="#"
  className="register-link"
  onClick={(e) => {
      e.preventDefault();
      setPage("signup");
  }}>
  SIGN UP
</a> */}
<Link to ='/signup'>signup</Link>
</p>
      </div>
    </div>
  );
}

export default Login;