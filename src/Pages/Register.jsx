import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rePassword, setRePassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        if (!email || !password || !rePassword) {
             if (!email || !password) {
                       Swal.fire({
                           title: "Please fill the All details",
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
                    }
            return;
        }
        if (password !== rePassword) {
            Swal.fire("Password does not match");
            return;
        }

        
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const newUser = { email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
          Swal.fire({
                       title: "Resgistration  Successful... please Login",
                       text: "You clicked the button!",
                       icon: "success"
                   });
        navigate('/login');
    };

    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-md-3"></div>
                    <div className="col-md-6 mt-5 mb-5">
                        <div style={{ background: "linear-gradient(90deg,  #878986ff, #337e33ff)" }} className='border-5 mt-5 p-5 rounded-3'>
                            <h2 className='text-center'>Register</h2>
                            <form onSubmit={handleRegister}>
                                <div className="mb-3 mt-3">
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className='form-control mt-4' placeholder='Enter your Email' id="email" />
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='form-control mt-4' placeholder='Password' id="password" />
                                    <input type="password" value={rePassword} onChange={(e) => setRePassword(e.target.value)} className='form-control mt-4 mb-4' placeholder='Re-Enter Password' id="re-password" />
                                    <p className='text-center'> <Link to="/login" className='text-decoration-none text-dark'>You have already registered?</Link></p>
                                    <div className='text-center mb-4'><button type="submit" className='btn btn-success'>Register</button></div>
                                    <div className='text-center'><Link to="/login" className='text-dark'>LogIn</Link></div>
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

export default Register
