import "./login.css";
import { useState } from "react";
import authservice from "../services/authservice";
import { Link } from "react-router";
import { useNavigate } from "react-router";

function Signup() {
const navigate = useNavigate();
const [name, setName] = useState("")
const [dob, setDob] = useState("")
const [phone, setPhone] = useState("")
const [email, setEmail] = useState("")
const [username, setUsername] = useState("")
const [password, setPassword] = useState("")

const handlesubmit = async (event) => {

    event.preventDefault();

    const response = await authservice.signup(
        name,
        dob,
        phone,
        email,
        username,
        password
    );

if(response.success){

    localStorage.setItem(
        "user",
        JSON.stringify(response.data)
    );

    // alert("Signup successful");

    navigate("/dashboard");
} else {

        alert(response.message);

    }
console.log("Signup button clicked");
    console.log("Name:", name);
    console.log("DOB:", dob);
    console.log("Phone:", phone);
    console.log("Email:", email);
    console.log("Username:", username);
    console.log("Password:", password);
}
  return (
    <div className="container">
      <div className="login-box">

        <h1>Sign Up</h1>

<input
    type="text"
    placeholder="Name"
    onChange={(e) => setName(e.target.value)}/>

<input 
    type="date"
    placeholder="DOB(dd-mm-yyyy)"
    onChange={(e) => setDob(e.target.value)}/>

<input
    type="tel"
    placeholder="Phone Number"
    onChange={(e) => setPhone(e.target.value)}/>

<input
    type="email"
    placeholder="Email"
    onChange={(e) => setEmail(e.target.value)}/>

<input
    type="text"
    placeholder="Username"
    onChange={(e) => setUsername(e.target.value)}/>

<input
    type="password"
    placeholder="Password"
    onChange={(e) => setPassword(e.target.value)}/>

    <button onClick={handlesubmit}>
        Sign Up
    </button>

        <p>
          Already Have an Account??
          {/* <a
            className="register-link"
            onClick={() => setPage("login")}
          >
            LOGIN
          </a> */}
          <Link to ='/login'>Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
