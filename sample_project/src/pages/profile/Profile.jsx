import "./profile.css";
import { useState } from "react";
import authservice from "../../services/authservice";

function Profile() {

const user = JSON.parse(localStorage.getItem("user"));

const [editMode, setEditMode] = useState(false);

const [name, setName] = useState(user.name);
const [dob, setDob] = useState(user.dob);
const [phone, setPhone] = useState(user.phone);
const [email, setEmail] = useState(user.email);
const [username, setUsername] = useState(user.username);
const [password, setPassword] = useState(user.password);

    return (
        <div className="container">
            <div className="profile-box">

            <img
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5t3PXrX18kA1bxC4jX5GFouYmPOsaX9-Phw&s"
  className="profile-pic"
  alt="Profile"
/>
                <h1>Profile</h1>
                

                {!editMode ? (
                    <>
                        <div className="profile-info">
                            <p><b>Name :</b> {name}</p>
                            <p><b>DOB :</b> {dob.substring(0,10)}</p>
                            <p><b>Phone :</b> {phone}</p>
                            <p><b>Email :</b> {email}</p>
                            <p><b>Username :</b> {username}</p>
                            <p><b>Password :</b> {password}</p>
                        </div>

<button onClick={() => setEditMode(true)}>
    Edit Profile
</button>
 </>
) : ( <>
    <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
/>

<input
    type="text"
    value={dob}
    onChange={(e) => setDob(e.target.value)}
/>

<input
    type="text"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
/>

<input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
/>

<input
    type="text"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
/>
<input
    type="text"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
/>

<button
    onClick={async () => {

        const response = await authservice.updateProfile(
            name,
            dob,
            phone,
            email,
            username,
            password
        );

        if (response.success) {

            localStorage.setItem(
                "user",
                JSON.stringify(response.data)
            );

            alert("Profile updated successfully!");

            setEditMode(false);

        }
       else {

    console.log(response);
    alert("Update failed");

}

    }}
>
    Save Changes
</button>
                    </>
                )}

            </div>
        </div>
    );
}
export default Profile