import { Modal, Form, Button } from "react-bootstrap";
import { useState } from "react";
import useLocalStorage from "react-use-localstorage";
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

function Login(props) {
  const [show, setShow] = useState(true);
  const [login, setLogin] = useState(true);
  const [signup, setSignUp] = useState(false);
  const [otpVerification, setOtpVerification] = useState(false);
  const [title, setTitle] = useState("Login");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [sendOtp, setSendOtp] = useState("");
  const [verifyOtp, setVerifyOtp] = useState("");
  const [userDataLocal, setUserData] = useLocalStorage("userData", "");

  function handleClose() {
    setShow(false);
  }

  function showSignupModal() {
    setOtpVerification(false);
    setLogin(false);
    setSignUp(true);
    setTitle("Create Account");
  }

  function showLoginModal() {
    setOtpVerification(false);
    setLogin(true);
    setSignUp(false);
    setTitle("Login");
  }

  function showOtpVerificationModal() {
    setLogin(false);
    setSignUp(false);
    setOtpVerification(true);
    setTitle("OTP Verification");
  }

  function doLogin() {
    let data = { email: loginEmail, password: loginPassword };
    axios({
      url: apiUrl + "/user/login",
      method: "post",
      data: data,
    })
      .then((result) => {
        if (result.data.success) {
          setUserData(JSON.stringify(result.data.data));
          if (props && typeof props.onLogin === "function") {
            props.onLogin(result.data.data);
          }
          handleClose();
        } else {
          alert("Invalid credentials");
        }
      })
      .catch(() => alert("Something went wrong"));
  }

  function doSignUp() {
    let data = {
      firstName,
      lastName,
      email: signUpEmail,
      password: signUpPassword,
    };
    axios({
      url: apiUrl + "/add/user",
      method: "post",
      data,
    })
      .then((result) => {
        if (result.data.success) {
          
          setSendOtp(result.data.data);
          showOtpVerificationModal();
        }
      })
      .catch((err) => alert(err));
  }

  function verifyOtp1() {
    if (parseInt(sendOtp) === parseInt(verifyOtp)) {
      setLogin(true);
      setOtpVerification(false);
      setTitle("Login");
    } else {
      alert("Invalid OTP");
    }
  }

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      backdrop="static"
      dialogClassName="custom-modal"
    >
      <div
        style={{
          background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
          color: "white",
          textAlign: "center",
          padding: "1.2rem 0",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
        }}
      >
        <h3 className="fw-bold mb-0">{title}</h3>
      </div>

      <Modal.Body
        style={{
          backgroundColor: "#f8f9ff",
          padding: "2rem",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
        }}
      >
        {/* LOGIN FORM */}
        {login && (
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                className="rounded-pill shadow-sm border border-gray-300"
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                className="rounded-pill shadow-sm border border-gray-300"
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </Form.Group>

            <Button
              className="w-100 py-2 mt-2 fw-semibold rounded-pill"
              style={{
                background: "linear-gradient(to right, #4f46e5, #9333ea)",
                border: "none",
              }}
              onClick={doLogin}
            >
              Login
            </Button>

            <div className="text-center mt-3">
              <small>
                Don’t have an account?{" "}
                <span
                  className="text-primary fw-semibold cursor-pointer"
                  onClick={showSignupModal}
                  style={{ cursor: "pointer" }}
                >
                  Sign up
                </span>
              </small>
            </div>
          </Form>
        )}

        {/* SIGNUP FORM */}
        {signup && (
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter first name"
                className="rounded-pill shadow-sm border border-gray-300"
                onChange={(e) => setFirstName(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter last name"
                className="rounded-pill shadow-sm border border-gray-300"
                onChange={(e) => setLastName(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                className="rounded-pill shadow-sm border border-gray-300"
                onChange={(e) => setSignUpEmail(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Create password"
                className="rounded-pill shadow-sm border border-gray-300"
                onChange={(e) => setSignUpPassword(e.target.value)}
              />
            </Form.Group>

            <Button
              className="w-100 py-2 mt-2 fw-semibold rounded-pill"
              style={{
                background: "linear-gradient(to right, #10b981, #059669)",
                border: "none",
              }}
              onClick={doSignUp}
            >
              Sign Up
            </Button>

            <div className="text-center mt-3">
              <small>
                Already have an account?{" "}
                <span
                  className="text-primary fw-semibold"
                  onClick={showLoginModal}
                  style={{ cursor: "pointer" }}
                >
                  Login
                </span>
              </small>
            </div>
          </Form>
        )}

        {/* OTP VERIFICATION */}
        {otpVerification && (
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Enter OTP</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter OTP received on email"
                className="rounded-pill shadow-sm border border-gray-300"
                onChange={(e) => setVerifyOtp(e.target.value)}
              />
            </Form.Group>
            <Button
              className="w-100 py-2 fw-semibold rounded-pill"
              style={{
                background: "linear-gradient(to right, #f59e0b, #d97706)",
                border: "none",
              }}
              onClick={verifyOtp1}
            >
              Verify OTP
            </Button>
          </Form>
        )}
      </Modal.Body>

      {/* Add soft drop shadow + rounded border for modal itself */}
      <style>
        {`
          .modal-content.custom-modal, .custom-modal .modal-content {
            border-radius: 20px !important;
            overflow: hidden;
            box-shadow: 0 8px 24px rgba(0,0,0,0.15);
            border: none;
          }
        `}
      </style>
    </Modal>
  );
}

export default Login;
