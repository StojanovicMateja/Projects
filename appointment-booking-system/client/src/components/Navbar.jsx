import {useState} from "react";
function Navbar() {
    const [isLoginOpen, setisLoginOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loggedInUser, setLoggedInUser] = useState(null);

    function handleLogin(){
      if(!email || !password){
        alert("Please enter both email and password.");
        return;
    }
    if(!email.includes("@") || !email.includes(".")){
        alert("Please enter a valid email address.");
        return;
    }
    if(password.length < 6){
        alert("Password must be at least 6 characters long.");
        return;
    }
    alert("Login successful!");

    setisLoginOpen(false);
    setEmail("");
    setPassword("");
    setLoggedInUser(email);
  }


    return(
        <header className = "navbar">
        <h2 className = "logo">BookIt.</h2>
        <nav>
          <a href = "#home">Home</a>
          <a href = "#services">Services</a>
          <a href = "#about">About</a>
        </nav>

        {loggedInUser ? (
          <div className = "user-info">
            <span>{loggedInUser}</span>
            <button className = "logout-button" onClick = {() => setLoggedInUser(null)}>Logout</button>
          </div>
        ) : (
          <button className = "login-button" onClick = {() => setisLoginOpen(true)}>Login</button>
        )
      }
        {isLoginOpen && (
          <div className = "login-modal" onClick={() => setisLoginOpen(false)}>
            <div className = "login-content" onClick={(event) => event.stopPropagation()}>
              <h2>Login</h2>

              <input 
                type = "email" 
                placeholder = "Email address" 
                value = {email}
                onChange = {(event) => setEmail(event.target.value)}
              />
              <input 
                type = "password" 
                placeholder = "Password" 
                value = {password}
                onChange = {(event) => setPassword(event.target.value)}
              />
              <button onClick = {handleLogin}>Sign In</button>
              <button onClick = {() => setisLoginOpen(false)}>Close</button>
          </div>
        </div>
        )}
      </header>
    )
}
export default Navbar;
