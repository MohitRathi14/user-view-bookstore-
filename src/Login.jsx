import { Modal, Form, Button } from "react-bootstrap";
import { useState } from "react";
import useLocalStorage from "react-use-localstorage";
import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL;

function Login() {
  let [show, setShow] = useState(true);
  let [login, setLogin] = useState(true);
  let [signup, setSignUp] = useState(false);
  let [otpVerification, setOtpVerification] = useState(false);
  function showOtpVerificationModal() {
    setLogin(false);
    setSignUp(false);
    setOtpVerification(true);
    setTitle("OTP Verification");
  }
  let [title, setTitle] = useState("Login");
  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");
  let [signUpEmail, setSignUpEmail] = useState("");
  let [loginEmail,setLoginEmail]=useState("");
  let [loginPassword,setLoginPassword]=useState("");
  let [signUpPassword, setSignUpPassword] = useState("");
  let [sendOtp, setSendOtp] = useState("");
  let [verifyOtp, setVerifyOtp] = useState("");
  // hook to persist user data token into localStorage
  const [userDataLocal, setUserData] = useLocalStorage("userData", "");
  function handleClose() {
    setShow(false);
  }
  function doLogin() {
    //login logic
    let data = {
      email: loginEmail,
      password: loginPassword,
    };
    axios({
      url: apiUrl + "/user/login",
      method: "post",
      data: data,
    }).then((result) => {
      if (result.data.success) {
        alert("Login Sucessfull");
  console.log(result.data.data);
  setUserData(JSON.stringify(result.data.data));
        handleClose();
      } else {
        alert("Invalid User Name/Password");
      }
    }).catch((err)=>{
      alert("Something went wrong");
    });
  }
  function doSignUp() {
    let data = {
      firstName: firstName,
      lastName: lastName,
      email: signUpEmail,
      password: signUpPassword,
    };
    axios({
      url: apiUrl + "/add/user",
      method: "post",
      data: data,
    })
      .then((result) => {
        if (result.data.success) {
          alert("Login Sucessfull");
          console.log(result.data.data);
          setSendOtp(result.data.data);
        }
        showOtpVerificationModal();
        // showLoginModal()
      })
      .catch((err) => {
        alert(err);
      });
  }

  function showSignupModal() {
    setOtpVerification(false);
    setLogin(false);
    setSignUp(true);
    setTitle("Sign Up");
    
  }
  function showLoginModal() { 
    setOtpVerification(false);
    setLogin(true);
    setSignUp(false);
    setTitle("Login");
  }
  function verifyOtp1() {
    if (parseInt(sendOtp) === parseInt(verifyOtp)) {
      alert("Otp Verified Sucessfully");
      setLogin(true);
      setOtpVerification(false);
      setTitle("Login");
      
    } else {
      alert("Invalid Otp");
    }
  }
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {login && (
          <Form>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Type Email Here"
                onChange={(e)=>{setLoginEmail(e.target.value)}}
              ></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Type Password Here"
                onChange={(e)=>{setLoginPassword(e.target.value)}}
              ></Form.Control>
            </Form.Group>
            <Button className="mt-2" variant="success" onClick={doLogin}>
              Login
            </Button>
            <p>
              Do you hava account ?{" "}
              <span className="text-danger" onClick={showSignupModal}>
                {" "}
                Sign up{" "}
              </span>
            </p>
          </Form>
        )}
        {signup && (
          <Form>
            <Form.Group>
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="Text"
                placeholder="Type First Name Here"
                onChange={(e) => setFirstName(e.target.value)}
              ></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="Text"
                placeholder="Type Last Name Here"
                onChange={(e) => setLastName(e.target.value)}
              ></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Type Email Here"
                onChange={(e) => setSignUpEmail(e.target.value)}
              ></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Type Password Here"
                onChange={(e) => setSignUpPassword(e.target.value)}
              ></Form.Control>
            </Form.Group>
            <Button className="mt-2" variant="success" onClick={doSignUp}>
              SignUp
            </Button>
            <p>
              {" "}
              <span className="text-danger" onClick={showLoginModal}>
                {" "}
                Login{" "}
              </span>
            </p>
          </Form>
        )}
        {otpVerification && (
          <Form>
            <Form.Group>
              <Form.Label>OTP</Form.Label>
              <Form.Control
                type="text"
                placeholder="Type OTP Here"
                onChange={(e) => setVerifyOtp(e.target.value)}
              ></Form.Control>
            </Form.Group>
            <Button className="mt-2" variant="success" onClick={verifyOtp1}>
              Verify OTP
            </Button>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
}
export default Login;
