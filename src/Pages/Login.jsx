import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) {
            Swal.fire({
                title: "Please fill the Email and Password",
                showClass: {
                    popup: `
      animate__animated
      animate__fadeInUp
      animate__faster
    `
                },
                hideClass: {
                    popup: `
      animate__animated
      animate__fadeOutDown
      animate__faster
    `
                }
            });
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {

            localStorage.setItem('loggedInUser', JSON.stringify(user));
            Swal.fire({
                title: "Login Successful",
                text: "You clicked the button!",
                icon: "success"
            });
            navigate('/'); // Redirect to landing page
        } else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: " Invalid Password or Email",
             
            });
        }
    };

    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-md-3"></div>
                    <div className="col-md-6 mt-5 mb-5">
                        <div style={{ background: "linear-gradient(90deg,  #878986ff, #337e33ff)" }} className='border-5 mt-5 p-5 rounded-3'>
                            <h2 className='text-center'>Login</h2>
                            <form onSubmit={handleLogin}>
                                <div className="mb-3 mt-3">
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className='form-control mt-4' placeholder='Email' id="email" />
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='form-control mt-4 mb-4' placeholder='Password' id="password" />
                                    <p className='text-center'><Link className='text-decoration-none text-dark' to="/password">Forgot your Password?</Link></p>
                                    <div className='text-center mb-4'><button type="submit" className='btn btn-success'>LogIn</button></div>
                                    <div className='text-center'><Link to="/register" className='text-dark'>Register</Link></div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-md-3"></div>
                </div>
            </div>
        </div>
    )
}

export default Login
