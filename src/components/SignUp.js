import { useState, useEffect } from "react";
import "../styles/AuthForm.css";
import { useNavigate } from "react-router-dom";


export default function AuthForm() {

const base_url = "http://localhost:7000";
const navigate = useNavigate(); // Initialize useNavigate hook

  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
 const [message, setMessage] = useState("");

  useEffect(() => {
    // Mimic the initial animation behavior after 200ms
    setTimeout(() => {
      setIsSignUp(true);
    }, 200);
  }, []);

  const toggleForm = () => {
    setIsSignUp((prev) => !prev);
  };

  const handleSignUp = async () => {
    const userData = { fullName, email, mobile, password };
    console.log(userData);

    try {
      const response = await fetch("http://localhost:7000/v1/user/createUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Signup successful:", data.message);
        setMessage(`Signup successful:${data.message}`); // Set success message
        // Reset form fields
        setName("");
        setEmail("");
        setMobileNumber("");
        setPassword("");
        // Navigate to login page
        // navigate("/login");
        // Switch to login form
        setIsSignUp(false);
      } else {
        const errorData = await response.json();
        console.error("Signup failed:", errorData.message);
        setMessage(`Signup failed: ${errorData.message}`); // Set error message
      }
    } catch (error) {
      console.error("Error during signup:", error);
      setMessage(`Error during signup: ${error.message}`); // Set error message
    }
  };

  const handleLogin = async () => {
    setMessage(""); // Reset message
    const userData = { email, password };
    console.log("login" ,userData);
    try {
      const response = await fetch("http://localhost:7000/v1/user/loginUser", {
        method: "POST",
        headers: {   
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        const contentType = response.headers.get("Content-Type");
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();
          console.log("data",data);
          console.log("Login successful:", data.message);
          console.log("Login successful:", data.data);
          setMessage(`Login successful: ${data.message}`); // Set success message
          // Save token in localStorage
          console.log("Saving token to localStorage:", data.data);
          localStorage.setItem("auth-token", data.data);
          console.log("Token saved in localStorage:", localStorage.getItem("auth-token"));
         
          // Reset form fields
          setEmail("");
          setPassword("");
          // Navigate to todo page
          navigate("/todo");
        } else {
          console.error("Unexpected response format");
          setMessage("Unexpected response format"); // Set error message
        }
      } else {
        const errorData = await response.json();
        console.error("Login failed:", errorData.message);
        setMessage(`Login failed: ${errorData.message}`); // Set error message
      }
    } catch (error) {
      console.error("Error during login:", error);
      setMessage(`Error during login: ${error.message}`); // Set error message
    }
  };
  return (
    <div id="container" className={`container ${isSignUp ? "sign-up" : "sign-in"}`}>
      {/* FORM SECTION */}
      <div className="row">
        {/* SIGN UP FORM */}
        <div className="col align-items-center flex-col sign-up">
          <div className="form-wrapper align-items-center">
            <div className="form sign-up">
              <div className="input-group">
                <i className="bx bxs-user"></i>
                <input type="text" 
                placeholder="Username" 
                value={fullName}
                onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <i className="bx bx-mail-send"></i>
                <input type="email" 
                placeholder="Email"
                value ={email}
                onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="input-group">
                <i className="bx bxs-lock-alt"></i>
                <input type="mobileNumber" 
                placeholder="Mobile Number"
                value ={mobile}
                onChange={(e) => setMobileNumber(e.target.value)} />
              </div>
              <div className="input-group">
                <i className="bx bxs-lock-alt"></i>
                <input type="password" 
                placeholder="Password"
                value ={password} 
                onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              
              <button onClick={handleSignUp}>Sign up</button>
              {message && <p className="message">{message}</p>} {/* Display server message */}
              <p>
                <span>Already have an account?</span>
                <b onClick={toggleForm} className="pointer">
                  Sign in here
                </b>
              </p>
            </div>
          </div>
        </div>
        {/* END SIGN UP FORM */}

        {/* SIGN IN FORM */}
        <div className="col align-items-center flex-col sign-in">
          <div className="form-wrapper align-items-center">
            <div className="form sign-in">
            <div className="input-group">
                <i className="bx bx-mail-send"></i>
                <input type="email" 
                placeholder="Email"
                value ={email}
                onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="input-group">
                <i className="bx bxs-lock-alt"></i>
                <input type="password" 
                placeholder="Password"
                value={password}
                onChange = {(e) => setPassword(e.target.value)} />
              </div>
              <button onClick={handleLogin}>Sign in</button>
              {message && <p className="message">{message}</p>} {/* Display server message */}
              <p>
                <b>Forgot password?</b>
              </p>
              <p>
                <span>Don't have an account?</span>
                <b onClick={toggleForm} className="pointer">
                  Sign up here
                </b>
              </p>
            </div>
          </div>
        </div>
        {/* END SIGN IN FORM */}
      </div>
      {/* END FORM SECTION */}

      {/* CONTENT SECTION */}
      <div className="row content-row">
        {/* SIGN IN CONTENT */}
        <div className="col align-items-center flex-col">
          <div className="text sign-in">
            <h2>Welcome</h2>
          </div>
          <div className="img sign-in"></div>
        </div>
        {/* END SIGN IN CONTENT */}

        {/* SIGN UP CONTENT */}
        <div className="col align-items-center flex-col">
          <div className="img sign-up"></div>
          <div className="text sign-up">
            <h2>Join with us</h2>
          </div>
        </div>
        {/* END SIGN UP CONTENT */}
      </div>
      {/* END CONTENT SECTION */}
    </div>
  );
}
