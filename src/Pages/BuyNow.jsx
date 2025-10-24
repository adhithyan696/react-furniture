import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { Card, CardContent, CardMedia, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const steps = ['Enter Delivery Detailes', 'Payment Method', 'Preview '];

export default function HorizontalLinearStepper() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [deliveryDetails, setDeliveryDetails] = React.useState({
    firstName: '',
    mobileNumber: '',
    email: '',
    country: '',
    state: '',
    flat: '',
    area: '',
    landmark: '',
    pincode: ''
  });
  const [paymentMethod, setPaymentMethod] = React.useState('');

  const handleDetailsChange = (e) => {
    const { id, value } = e.target;
    setDeliveryDetails(prevDetails => ({ ...prevDetails, [id]: value }));
  };

  const handleEditDetails = (step) => {
    setActiveStep(step);
  };

  const handleCancelOrder = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to cancel this order?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, cancel it!'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Order Canceled',
          text: 'Your order has been successfully canceled.',
          icon: 'success',
          confirmButtonText: 'Continue Shopping'
        }).then(() => {
          navigate('/');
        });
      }
    });
  };

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    const proceed = () => {
      let newSkipped = skipped;
      if (isStepSkipped(activeStep)) {
        newSkipped = new Set(newSkipped.values());
        newSkipped.delete(activeStep);
      }
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      setSkipped(newSkipped);
    };

    if (activeStep === steps.length - 1) {
      // If it's the last step, show the success modal
      Swal.fire({
        title: 'Order Placed!',
        text: 'Your order has been placed successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        confirmButtonColor: '#2e7d32'
      }).then(() => {
        navigate('/');
      });
    } else {
      proceed();
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderStepArrayContent = (stepCount) => {
    switch (stepCount) {
      case 0: return (
        <div>
          <h1>Delivery Details</h1>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={6}><TextField fullWidth id="firstName" label="First Name" variant="standard" value={deliveryDetails.firstName} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth id="mobileNumber" label="Mobile Number" variant="standard" value={deliveryDetails.mobileNumber} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12}><TextField fullWidth id="email" label="Email" variant="standard" value={deliveryDetails.email} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12}><TextField fullWidth id="flat" label="Flat, House no, Building, Company, Apartment" variant="standard" value={deliveryDetails.flat} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12}><TextField fullWidth id="area" label="Area, Street, Sector, Village" variant="standard" value={deliveryDetails.area} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth id="landmark" label="Landmark" variant="standard" value={deliveryDetails.landmark} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth id="pincode" label="Pincode" variant="standard" value={deliveryDetails.pincode} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth id="state" label="State" variant="standard" value={deliveryDetails.state} onChange={handleDetailsChange} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth id="country" label="Country" variant="standard" value={deliveryDetails.country} onChange={handleDetailsChange} /></Grid>
          </Grid>






        </div>
      )
      case 1: return (
        <div>
          <h1>Payment Method</h1>
          <div className="row">
            <Grid container spacing={3} sx={{ p: 3, mt: 2 }}>
              {['Google Pay', 'UPI', 'Net Banking', 'PhonePe', 'Paytm', 'Cash On Delivery'].map((method) => (
                <Grid item xs={12} sm={6} md={4} key={method}>
                  <Button
                    fullWidth
                    variant={paymentMethod === method ? "contained" : "outlined"}
                    color="success"
                    onClick={() => setPaymentMethod(method)}
                    sx={{ justifyContent: 'flex-start', textTransform: 'none', p: 2 }}
                  >
                    {method}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h1>Preview Order</h1>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {/* Product Details */}
            <Grid item xs={12} md={5}>
              <Card>
                <CardMedia
                  component="img"
                  height="250"
                  image="https://i.pinimg.com/736x/1f/19/33/1f1933569b8555d8c5a8fe6d51a91b36.jpg"
                  alt="Tulip Chair"
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    Tulip Chair
                  </Typography>
                  <Typography variant="h6" color="text.primary">
                    Price: ₹12,500.00
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Delivery and Payment Details */}
            <Grid item xs={12} md={7}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h6">Delivery Address</Typography>
                    <button className='btn btn-warning ' size="small" onClick={() => handleEditDetails(0)  }>Edit</button>
                  </Box>
                  <Typography variant="body1">{deliveryDetails.firstName}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {deliveryDetails.flat}, {deliveryDetails.area}<br />
                    {deliveryDetails.landmark}<br />
                    {deliveryDetails.state}, {deliveryDetails.country} - {deliveryDetails.pincode}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Email: {deliveryDetails.email}<br />
                    Mobile: {deliveryDetails.mobileNumber}
                  </Typography>

                  <hr />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, mb: 1 }}>
                    <Typography variant="h6">Payment Method</Typography>
                    <button className='btn btn-warning ms-2' size="small" onClick={() => handleEditDetails(1)}>Edit</button>
                  </Box>
                  <Typography variant="body1">{paymentMethod || 'Not Selected'}</Typography>

                  <Box sx={{ mt: 4, textAlign: 'right' }}>
                    <Button variant="outlined" color="error" onClick={handleCancelOrder}>Cancel Order</Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </div>
      )
    }
  }

  return (

    <Box sx={{ width: '70%', marginLeft: "150px", marginTop: "40px", marginBottom: "30px" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Mandatory</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button color='inherit' onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {renderStepArrayContent(activeStep)}

          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="success" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <Button onClick={handleNext}>
              {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
} 