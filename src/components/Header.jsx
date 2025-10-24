import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Header() {
    const [isStarted, setIsStarted] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
 
        const getStartedClicked = sessionStorage.getItem('getStartedClicked');
        if (getStartedClicked === 'false') {
            setIsStarted(true);
        }
    }, []);

    const handleGetStartedClick = () => {
        // Disable the button
        setIsStarted(true);
        // Store the state in session storage
        sessionStorage.setItem('getStartedClicked', 'true');
        // Navigate to the login page
        navigate('/login');
    };

    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar     style={{
          background: "linear-gradient(90deg, #264516fe, #6e796dff)",
        }} position="sticky" className='bg-dark'>
                    
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="dark"
                            aria-label="menu"
                            sx={{ mr: 3 }}
                        >
                            <a href="/"> <img style={{width:"50px"}} src="167f2e1204bfd5f0d812c9dee4eb4c5b-removebg-preview.png"  alt="" /></a>
                       
                        </IconButton>
                        <Typography className=' font-family: "Inter", sans-serif;' variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            AGO Furnitures
                        </Typography>
                        <Button
                            variant="contained"
                            color="success"
                            onClick={handleGetStartedClick}
                            disabled={isStarted}
                        >
                            Get Started
                        </Button>
                    </Toolbar>
                </AppBar>
            </Box>

        </>
    )
}

export default Header
