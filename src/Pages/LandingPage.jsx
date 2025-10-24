import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';



function LandingPage() {
  const navigate = useNavigate();

  const handleBuyNowClick = () => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      navigate('/buyNow');
    } else {
      alert('Please log in or register to proceed.');
    }
  };
  return (
    <>
  
      {/* first section */}
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src="https://i.pinimg.com/1200x/a9/64/08/a96408577c89086279508cff045dcb6f.jpg" alt="" />
          

        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://i.pinimg.com/1200x/ba/a2/ba/baa2bac42d3c33da1e20b366ee007241.jpg" alt="" />

        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://i.pinimg.com/1200x/5f/e4/88/5fe488b1ffcbd9a96a30269cef67504c.jpg" alt="" />

        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://i.pinimg.com/1200x/91/65/22/9165224d25fd25f5f9f1701541478a61.jpg" alt="" />

        </Carousel.Item>

      </Carousel>


      <section style={{
        background: "linear-gradient(90deg, #878986ff, #747674ff)",
      }} position="fixed" className='bg-dark ' >


        {/* Second section */}

        {/* row */}
        <div className="row">
          <div className="col-md-1"></div>
          <div className="col-md-10">
            <div className="row">
              <div className="col-4 mt-5">
                <Card sx={{ maxWidth: 300, p: 1 }}>
                  <CardMedia
                    sx={{ height: 250 }}
                    image="https://i.pinimg.com/736x/1f/19/33/1f1933569b8555d8c5a8fe6d51a91b36.jpg"
                    title="green iguana"
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      	Tulip Chair
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Lizards are a widespread group of squamate reptiles, with over 6,000
                      species, ranging across all continents except Antarctica
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <button className='btn btn-success' onClick={handleBuyNowClick}>Buy Now</button>
                  
                  </CardActions>
                </Card>

              </div>

              <div className="col-4 mt-5">
                <Card sx={{ maxWidth: 300, p: 1 }}>
                  <CardMedia
                    sx={{ height: 250 }}
                    image="https://i.pinimg.com/736x/ad/46/4e/ad464e1cb0fcef2e0f8e2fa472fb1f7b.jpg"
                    title="green iguana"
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    Vintage Chair
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Lizards are a widespread group of squamate reptiles, with over 6,000
                      species, ranging across all continents except Antarctica
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <button className='btn btn-success' onClick={handleBuyNowClick}>Buy Now</button>
                   </CardActions>
                </Card>

              </div>

              <div className="col-4 mt-5">
                <Card sx={{ maxWidth: 300, p: 1 }}>
                  <CardMedia
                    sx={{ height: 250 }}
                    image="https://i.pinimg.com/736x/00/fe/03/00fe03f790a88f662f5b380ff3ac77a8.jpg"
                    title="green iguana"
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      Armchair
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Lizards are a widespread group of squamate reptiles, with over 6,000
                      species, ranging across all continents except Antarctica
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <button className='btn btn-success' onClick={handleBuyNowClick}>Buy Now</button>
                   </CardActions>
                </Card>

              </div>

              <div className="col-4 mt-5">
                <Card sx={{ maxWidth: 300, p: 1 }}>
                  <CardMedia
                    sx={{ height: 250 }}
                    image="https://i.pinimg.com/736x/bd/f9/d7/bdf9d737389b4f4a204a30a63f04dad8.jpg"
                    title="green iguana"
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                       Recliner Chair
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Lizards are a widespread group of squamate reptiles, with over 6,000
                      species, ranging across all continents except Antarctica
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <button className='btn btn-success' onClick={handleBuyNowClick}>Buy Now</button>
                   </CardActions>
                </Card>

              </div>
              <div className="col-4 mt-5">
                <Card sx={{ maxWidth: 300, p: 1 }}>
                  <CardMedia
                    sx={{ height: 250 }}
                    image="https://i.pinimg.com/1200x/2d/e4/bb/2de4bbe066d76108d9551be7b7f5b04d.jpg"
                    title="green iguana"
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                     Club Chair
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Lizards are a widespread group of squamate reptiles, with over 6,000
                      species, ranging across all continents except Antarctica
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <button className='btn btn-success' onClick={handleBuyNowClick}>Buy Now</button>
                    </CardActions>
                </Card>

              </div>
              <div className="col-4 mt-5 mb-5">
                <Card sx={{
                  maxWidth: 300, p: 1, ":hover": {
                    zoom: "1:2"
                  }
                }}>
                  <CardMedia
                    sx={{ height: 250 }}
                    image="https://i.pinimg.com/736x/99/c3/72/99c3725ccf0cd91bab273baabf8d7c14.jpg"
                    title="green iguana"
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                      Folding Chair
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Lizards are a widespread group of squamate reptiles, with over 6,000
                      species, ranging across all continents except Antarctica
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <button className='btn btn-success' onClick={handleBuyNowClick}>Buy Now</button>
                   </CardActions>
                </Card>

              </div>



            </div>

          </div>
          <div className="col-md-1"></div>
        </div>

        {/* third section */}

        <div className="container">
          <h2 className='text-center mt-5  text-light '>Featured Products</h2>

          <div className="row">
            <div className="col-6 ">
              <p className='text-light mt-5 p-5 '>At AGO, we’re all about function and form. Think contemporary seating, elegant sideboards and minimalistic tables to add a touch of glamour and warmth to your spaces.</p>

            </div>
            <div className="col-6 mb-5">
              <img style={{ width: "300px" }} src="167f2e1204bfd5f0d812c9dee4eb4c5b-removebg-preview.png" alt="" />
            </div>
          </div>

        </div>


        {/* fourth section */}

        <section style={{
          background: "linear-gradient(90deg, #6e736eff, #1b4212ff)",
        }} >

          <div className="container">
            <div className="row">
              <div className="col-7 mt-5 mb-5">
                <img style={{ width: "500px" }} src="https://www.lapanddado.com/wp-content/uploads/2022/09/Our-Work-1.png" alt="" />

              </div>
              <div className="col-1"></div>
              <div className="col-4 mt-5 text-light">

                <h3>PHILOSOPHY</h3>
                <p className='mt-3'>Creating beautiful spaces, crafted to last. Our products combine modern aesthetics, durable construction and quality materials to create spaces that are truly a reflection of you. Order from our online selection or tailor it to your needs, each of our pieces are crafted in-house to provide practical and enduring solutions.</p>


              </div>


              <div className="col-4 mt-5 text-light">

                <h3>OUR WORK</h3>
                <p className='mt-3'>AGO denotes joinery in wood and other materials used for construction. Our designs are defined by their streamlined, timeless aesthetic, balancing form and function to lend a contemporary appeal to your space. At the centre of our manufacturing process is an appreciation of natural materials, support for artisans and respect for the people who use our furniture. Each piece is meticulously handcrafted by skilled craftsmen, making it uniquely yours!</p>


              </div>
              <div className="col-1"></div>
              <div className="col-7 mt-5 mb-5">
                <img style={{ width: "500px" }} src="https://www.lapanddado.com/wp-content/uploads/2022/09/Our-Work-11.png" alt="" />

              </div>
              <div className="col-7 mt-5 mb-5 mb-5">
                <img style={{ width: "500px" }} src="https://www.lapanddado.com/wp-content/uploads/2022/09/Our-Work-12.png" alt="" />

              </div>
              <div className="col-1"></div>
              <div className="col-4 mt-5 text-light ">

                <h3>RESPONSIBLE DESIGN</h3>
                <p className='mt-3'>Respect for nature and it’s materials is at the heart of our work. Each of our made-to-order pieces are constructed for longevity and age beautifully. Wherever possible, we source wood from FSC certified suppliers, supporting sustainable forest management. We are also passionate about the care for special and senior animals and contribute to the committed team at Tails of Compassion  with each piece of pet furniture sold.</p>


              </div>
            </div>
          </div>

        </section>

       

      </section>
    </>
  )
}

export default LandingPage
