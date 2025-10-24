import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function Password() {
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [reNewPassword, setReNewPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !newPassword || !reNewPassword) {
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
                       });            return;
        }
        if (newPassword !== reNewPassword) {
            Swal.fire({
                           icon: "error",
                           title: "Oops...",
                           text: " new Password do not match",
                        
                       });
            return;
        }

        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.email === email);

        if (userIndex > -1) {
            users[userIndex].password = newPassword;
            localStorage.setItem('users', JSON.stringify(users));
            Swal.fire({
                title: "Pasword has reset successfully",
                icon: "success",
                draggable: true
            });
            navigate('/login');
        } else {
             Swal.fire("No user found with this email address");
        }
    };

    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-md-3"></div>
                    <div className="col-md-6 mt-5 mb-5">
                        <div style={{ background: "linear-gradient(90deg,  #878986ff, #337e33ff)" }} className='border-5 mt-5 p-5 rounded-3'>
                            <h2 className='text-center'>Forgot Password</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3 mt-3">
                                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className='form-control mt-4' placeholder='Enter your Email' />
                                    <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className='form-control mt-4' placeholder='Enter Your New Password' />
                                    <input type="password" value={reNewPassword} onChange={e => setReNewPassword(e.target.value)} className='form-control mt-4 mb-4' placeholder='Re-Enter New Password' />
                                    <div className='text-center mb-4'><button type="submit" className='btn btn-success'>Submit</button></div>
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

export default Password
