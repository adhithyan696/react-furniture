import React from 'react'
import Stack from '@mui/material/Stack';
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineScreenshotMonitor } from "react-icons/md";
import { Box } from '@mui/material';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';




function Preview() {
  return (
    <>
      <Stack direction={"row"} sx={{ display: "flex", justifyContent: "end", padding: "40px", gap: "10px" }}>
        {/* edit */}
        <button className='btn btn-success'><FaRegEdit /></button>
        {/* screenshot */}
        <button className='btn btn-success'><MdOutlineScreenshotMonitor /></button>
      </Stack>
      <Box sx={{ textAlign: 'center', p: 2 ,m:2}}>
        <Paper elevation={3}>
          <h2>Preview</h2>
          <h5 className='mt-3'>Delivery Details</h5>
          <div>
              <Divider sx={{mt:2}}>Personel Details</Divider>
              <h6>Adhithyan</h6>
              <h6>9876543210</h6>
              <h6>adf@gmail,com</h6>
              <Divider sx={{mt:2}}>Address</Divider>
              <h6>India</h6>
              <h6>Kerala</h6>
              <h6>171, Dream palace Kakkanad</h6>
              <h6>Kakkanad</h6>
              <h6>Near bus stand</h6>
              <h6>234567</h6>
              <Divider sx={{mt:2,}}>Payment Method</Divider>
              <h6 className='mb-3'>Cash On Delivery</h6>
          
          </div>

        </Paper>


      </Box>



    </>
  )
}

export default Preview
