import React from 'react'

function Footer() {
  return (
    <>
    <section style={{
      background:"linear-gradient(90deg, #0a0a09ff, rgba(3, 13, 4, 0.96)"
    }}>

      <div className="container">
        <div className="row">
          <div className="col-4 mt-5">
            <ul style={{listStyleType:"none",color:"white"}}>
              <li>Gift Card</li>
              <li>Terms of Use</li>
              <li>Privacy Policy</li>
              <li>FAQs</li>
              <li>Warranty Information</li>
              <li>Delivery & Packaging Information</li>
              <li>About Us</li>
            </ul>
            </div>
          <div className="col-4 mt-5 ms-5">
            <a style={{textDecoration:"none",color:"white"}} href="">Search</a>
            <form className='mt-2'>
              <input type="text" placeholder='Serch entire Store' className='form-contr' />
            </form>
          </div>
          <div className="col-3 mt-5">
            <ul style={{listStyleType:"none" ,color:"white"}}>
              <li>Customize & Bulk Orders</li>
              <li>My Account</li>
              <li>Contact Us </li>
              <li>ago@gmail.com</li>
              <li>+91-9874563219</li>
              <li>Mon - Sat 10:00 am to 7:00 pm IST</li>
            </ul>

          </div>
        </div>
      </div>

    </section>
      
    </>
  )
}

export default Footer
