  import { useState } from 'react'
  import { useNavigate } from 'react-router-dom';
  import './styles1.css'
  import './modal.css'

  function SignupModal({ onClose }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    // this passes the data to server
    const handleSubmit = async (e) => {
      alert(`Username: ${username}, Password: ${password}`)

      const res = await fetch('http://localhost:8000/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({username, password})
        } 
      )
    }

    return (
      <div className='modal' onClick={onClose}>
        <div className='contentContainer' onClick={(e) => e.stopPropagation()}>
          <div className='headerContainer'>
            Sign-up
          </div>
          <div className='usernameContainer'>
            <div className='signupContainerUsername'>
              Username:
              <br />
              <input className='signupInputUsername' placeholder='Enter a username' value={username} onChange={(e) => setUsername(e.target.value)}/>
            </div>
          </div>
          <div className='passwordContainer'>
            <div className='signupContainerPassword'>
              Password:
              <br />
              <input className='signupInputPassword' placeholder='Enter a password' value={password} onChange={(e) => setPassword(e.target.value)}/>
            </div>
          </div>
          <div className='submitButtonContainer'>
            <button className='submitSignup' onClick={handleSubmit}>Submit</button>
          </div>
        </div>
      </div>
    )
  }

  function LoginModal({ onClose }) {
    const navigate = useNavigate();
    const [usernameLogin, setUsernameLogin] = useState('');
    const [passwordLogin, setPasswordLogin] = useState('');

    const handleSubmit = async () => {
      const res = await fetch('http://localhost:8000/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({usernameLogin, passwordLogin})
        } 
      )

      const data = await res.json();

      if (res.ok) {
        navigate('/messaging');
      }
      else {
        alert(data.message);
      }
    }

    return (
      <div className='modal' onClick={onClose}>
        <div className='contentContainer' onClick={(e) => e.stopPropagation()}>
          <div className='headerContainer'>
            Login
          </div>
          <div className='usernameContainer'>
            <div className='loginContainerUsername'>
              Username:
              <br />
              <input className='loginInputUsername' placeholder='Enter your username' value={usernameLogin} onChange={(e) => setUsernameLogin(e.target.value)}/>
            </div>
          </div>
          <div className='passwordContainer'>
            <div className='loginContainerPassword'>
              Password:
              <br />
              <input className='loginInputPassword' placeholder='Enter your password' value={passwordLogin} onChange={(e) => setPasswordLogin(e.target.value)}/>
            </div>
          </div>
          <div className='submitButtonContainer'>
            <button className='submitLogin' onClick={handleSubmit}>Submit</button>
          </div>
        </div>
      </div>
    )
  }

  function Landing() {
    const [signupOpen, setSignupOpen] = useState(false);
    const openSignup = () => setSignupOpen(true);
    const closeSignup = () => setSignupOpen(false);
    
    const [loginOpen, setLoginOpen] = useState(false);
    const openLogin = () => setLoginOpen(true);
    const closeLogin = () => setLoginOpen(false);
    
    return (
      <div className='wholePage1'>
        <div className='inputContainer'>
          <div className='whiteBoxContainer'>
            <div className='whiteBox'>
              <div className='logo'>

              </div>
              <div className='loginButtonContainer' onClick={openLogin}>
                <button>Login</button>
              </div>
              <div className='signupButtonContainer' onClick={openSignup}>
                <button>Sign-up</button>
              </div>
              <div className='whiteBoxFooter'>

              </div>
            </div>
          </div>
          <div className='footerContainer'>

          </div>
        </div>
        <div className='imageContainer'>

        </div>
        {signupOpen && <SignupModal onClose={closeSignup} />}
        {loginOpen && <LoginModal onClose={closeLogin} />}
      </div>
    )
  }

  export default Landing