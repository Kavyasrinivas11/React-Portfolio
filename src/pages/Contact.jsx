import React, { useState } from 'react';
import { Container, Box, Paper, Typography, TextField, Button, FormControl, MenuItem, Select,} from '@mui/material';
import { IoIosMail, IoIosSend } from 'react-icons/io';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiIndeed } from 'react-icons/si';
import { FaLocationDot } from 'react-icons/fa6';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';

function Contact({ darkMode }) {

  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const [type, setType] = useState('General Inquiries');
  const [message, setMessage] = useState('');

  const sendMessage = () => {
    const userDetails = { name, mail, type, message };
    if (userDetails.name !== '' || userDetails.mail !== '' || userDetails.message !== '') {
      localStorage.setItem(userDetails.mail, JSON.stringify(userDetails));
      Swal.fire({
        title: "Message Sent Successfully!",
        icon: "success",
        draggable: true
      });
      setName('');
      setMail('');
      setType('');
      setMessage('');
    } else {
      Swal.fire({
        title: "Please enter your details!",
        icon: "warning",
      });
    }
  };

  return (
    <Box sx={{  minHeight: '100vh', background: darkMode ? ' #002850ff' : '#f2f2f2',transition: '0.3s ease', display: 'flex',
    justifyContent: 'center',mt:10, alignItems: 'center', p: { xs: 2, md: 2 }, pt: { xs: 10 }, }}>
      <Container  maxWidth={false} disableGutters sx={{ minHeight: '70vh',  display: 'flex', mb:{xs:10},  justifyContent: 'center',
          alignItems: 'center', }}>

    <Paper elevation={6} sx={{width:{xs:'90%',md:'70%'},borderRadius:'25px',pb: 3,display:'flex',flexDirection:{xs:'column',md:'row'}, 
            overflow: 'hidden', backgroundColor: darkMode ? '#f2f2f2' : '#000', backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.25)', boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)',
            transition: '0.4s ease',  '&:hover': { transform: 'scale(1.02)', boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',  }, }} >

          <Box  sx={{  flex: 1, p: { xs: 3, md: 6 },mt:{xs:10}, display: 'flex',  flexDirection: 'column', justifyContent: 'center',
              textAlign: { xs: 'center', md: 'center' },  }} >
            <Typography  variant="h3" sx={{   fontWeight: 700, mb: 5,  textShadow: '0 0 12px rgba(255,255,255,0.6)',
                color: darkMode ? 'black' : 'white', }} >
              Get In Touch
            </Typography>

            <Typography  variant="h6" sx={{   mb: 2,fontStyle: 'italic', textShadow: '0 0 8px rgba(255,255,255,0.4)',
                color: darkMode ? 'black' : 'white', textAlign: 'center', }} >
              <IoIosMail size={30} /> &nbsp;&nbsp;kavyasrinivas1102@gmail.com
            </Typography>

            <Typography variant="h6" sx={{   mb: 3,   fontStyle: 'italic', textShadow: '0 0 8px rgba(255,255,255,0.4)', 
            color: darkMode ? 'black' : 'white',  textAlign: 'center', }}>
              <FaLocationDot size={30} /> &nbsp;&nbsp;Kochi, Kerala, India
            </Typography>

            <Typography  sx={{fontSize:'1rem',marginTop: '35px',fontStyle:'italic',justifyContent: 'center', display: 'flex',
                gap: { xs: '25px', md: '50px' },  color: darkMode ? 'black' : 'white',  }}>
              <Link to="https://github.com/Kavyasrinivas11" target="_blank"><FaGithub size={30} /></Link>
              <Link to="https://www.linkedin.com/in/kavya--srinivas/" target="_blank"><FaLinkedinIn size={30} /></Link>
              <Link to="https://www.indeed.com/profile" target="_blank"><SiIndeed size={30} /></Link>
            </Typography>
          </Box>

          <Box  sx={{  flex: 1,  p: { xs: 3, md: 6 },mt:{xs:10},  display: 'flex',flexDirection: 'column', justifyContent: 'center',
              textAlign: 'center', }} >
        <Typography variant="h4" sx={{mb: 6,fontWeight: 600,textShadow:'0 0 6px rgba(0,0,0,0.3)',color:darkMode?'black':'white',}}>
              Let's Connect
            </Typography>

           
            <Box sx={{ display: 'flex', gap: 3,  flexDirection: { xs: 'column', md: 'row' } }} >
            <TextField  value={name} fullWidth onChange={(e)=>setName(e.target.value)}  variant="outlined"
                placeholder="Your Name"   sx={{  mb: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '30px',
                  transition: '0.3s','& .MuiOutlinedInput-root': { borderRadius: '30px',
                    '&:hover fieldset': { borderColor: 'white',  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)', },
                    '&.Mui-focused fieldset': { borderColor: 'white', boxShadow: '0 8px 32px rgba(21, 23, 56, 0.37)', }, }, }} />

              <TextField value={mail} fullWidth onChange={(e)=>setMail(e.target.value)}  variant="outlined" placeholder="Your Email"
                sx={{  mb: 4, backgroundColor: 'rgba(255,255,255,0.3)',  borderRadius: '30px',  transition: '0.3s',
                  '& .MuiOutlinedInput-root': { borderRadius: '30px',
                    '&:hover fieldset': {  borderColor: 'white', boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',  },
                    '&.Mui-focused fieldset': {   borderColor: 'white',boxShadow: '0 8px 32px rgba(21, 23, 56, 0.37)', }, }, }} />
            </Box>

          
          <FormControl fullWidth>
            <Select onChange={(e)=>setType(e.target.value)}  defaultValue="General Inquiries" sx={{  textAlign: 'left',
                backgroundColor: 'rgba(255,255,255,0.3)',  borderRadius: '30px',
                '& .MuiOutlinedInput-notchedOutline': {borderRadius: '30px',  },
                '&:hover .MuiOutlinedInput-notchedOutline': {  borderColor: 'white',  },
                '&.Mui-focused.MuiOutlinedInput-notchedOutline':{borderColor:'white',boxShadow:'0 8px 32px rgba(21, 23, 56, 0.37)',},
                }}>
                <MenuItem value="General Inquiries">General Inquiries</MenuItem>
                <MenuItem value="Project Inquiries">Project Inquiries</MenuItem>
                <MenuItem value="Collaboration Request">Collaboration Request</MenuItem>
                <MenuItem value="Feedback/Question">Feedback/Question</MenuItem>
              </Select>
            </FormControl>

            <TextField  onChange={(e)=>setMessage(e.target.value)}  value={message}  placeholder="Message ..."  variant="outlined"
              fullWidth  multiline rows={3}  sx={{  mt: 3,  mb: 5, backgroundColor: 'rgba(255,255,255,0.3)',
                borderRadius: '25px',  '& .MuiOutlinedInput-root': {   borderRadius: '30px',
                  '&:hover fieldset': {   borderColor: 'white',  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)', },
                  '&.Mui-focused fieldset': {   borderColor: 'white',  boxShadow: '0 8px 32px rgba(21, 23, 56, 0.37)',  }, }, }}/>


            <Button  onClick={sendMessage} variant="contained" size="large" sx={{ mx:'auto', width: { xs: '80%', md: '250px'},
                backgroundColor: darkMode ? '#383535ff' : '#f2f2f2', color: darkMode ? '#fff' : '#000',
                fontSize: '1rem',  fontWeight: 600,  px: 5, borderRadius: '15px', }}  >
              <IoIosSend size={30} /> &nbsp;&nbsp;&nbsp;Send Message
            </Button>
          </Box>

        </Paper>
      </Container>
    </Box>
  );
}

export default Contact;
