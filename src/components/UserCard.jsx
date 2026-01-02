import React from 'react';
import '../App.css';
import { Box, Typography, Button, Paper } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { FaAngular, FaNodeJs, FaReact } from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io';
import { SiExpress, SiMongodb } from 'react-icons/si';
import resume from '../assets/resume.pdf';

function UserCard({ profilePic, bio, darkMode }) {
  const bgColor = darkMode ? '#002850ff' : "#f2f2f2";
  const textColor = darkMode ? '#eee' : '#333';
  const accentColor = '#1fc0ba';

  return (
    <Box sx={{ background: bgColor, pt: { xs: 10, md: 20 } }}>
      {/* HERO SECTION */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column-reverse', md: 'row' },
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '70vh',
          gap: { xs: 5, md: 15 },
          px: { xs: 4, md: 20 },
          mb: 15,
        }}
      >
        <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Typography variant="h3" sx={{ mb: 8, color: accentColor }}>
            Hi There ! 👋
          </Typography>

          <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 8, color: accentColor }}>
            I'm Kavya Srinivas
          </Typography>

          <Typography
            variant="h4"
            className="typewriter"
            sx={{
              fontWeight: 'bold',
              color: darkMode ? '#fff' : '#000',
              fontSize: { xs: '1.3rem', md: '2.2rem' },
              borderRight: `2px solid ${darkMode ? '#fff' : '#000'}`,
            }}
          >
            MER(A)N STACK DEVELOPER
          </Typography>
          <Box sx={{ mt: 10,ml:{md:15} }}>
  <Button
    variant="contained"
    href={resume}
    download
    sx={{
      px: 5,
      py: 1.8,
      fontSize: '1rem',
      fontWeight: 600,
      borderRadius: '30px',
      textTransform: 'none',
      background: `linear-gradient(135deg, ${accentColor}, #6a11cb)`,
      boxShadow: `0 8px 25px rgba(0,0,0,0.25)`,
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-5px)',
        background: `linear-gradient(135deg, #6a11cb, ${accentColor})`,
      },
    }}
  >
   <DownloadIcon/>&nbsp;&nbsp;Resume
  </Button>
</Box>
        </Box>

        <Box
          component="img"
          src={profilePic}
          alt="Profile"
          sx={{
            width: { xs: '250px', md: '400px' },
            height: { xs: '250px', md: '400px' },
            borderRadius: '50%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease, box-shadow 0.4s ease',
            '&:hover': { transform: 'scale(1.1)', boxShadow: `0 0 40px ${accentColor}` },
          }}/>
          
      </Box>
      
      {/* INTRODUCTION SECTION */}
      <Paper
        elevation={5}
        sx={{
          mx: { xs: 2, md: 20 },
          mb: 20,
          p: { xs: 4, md: 8 },
          borderRadius: 4,
          background: darkMode ? '#00335bff' : '#fff',
          color: textColor,
          textAlign: 'justify',
        }}
      >
        <Typography variant="h3" sx={{ mb: 10, textAlign: 'center', color: accentColor }}>
          LET ME INTRODUCE MYSELF
        </Typography>

        <Typography variant="h6" sx={{ mb: 4, lineHeight: 1.8 }}>
          {bio}
        </Typography>

        <Typography variant="h6" sx={{ lineHeight: 1.8 }}>
          I’m proficient in <strong>JavaScript, C++, Rust, Node.js, and Java.</strong> I enjoy turning ideas
          into responsive, user-friendly interfaces and I enjoy working across both backend and frontend stacks.
          I have developed applications ranging from <b><i>Restaurant and Medical Equipment Management systems</i></b>
          to platforms supporting <b><i>Blood Donation services</i></b> in <strong>Python</strong> and modern UI websites
          like <b><i>Cake Shop and Yoga projects</i></b> to interactive apps like <b><i>Memory Game, Travel Tracker, and Banking App</i></b>
          in <strong>JavaScript & React</strong>, showcasing my ability to handle both <strong>front-end and back-end development.</strong>
        </Typography>
      </Paper>

      {/* ABOUT ME SECTION */}
      <Box sx={{ mb: 15, px: { xs: 4, md: 20 } }}>
        <Typography
          variant="h3"
          sx={{
            mb: 6,
            textAlign: { xs: 'center', md: 'left' },pl:{md:35},
            color: accentColor
          }}
        >
          KNOW WHO I AM
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column-reverse', md: 'row' },
            alignItems: 'center',
            gap: { xs: 8, md: 50 },
          }} >
          <Typography variant="h5" sx={{ lineHeight: 2, color: textColor,textAlign:'justify' }}>
            Hi everyone! , <strong>I’m Kavya Srinivas </strong> from Kerala, India. I’m currently gaining industry experience
            through an internship at Luminar Technolab, Kochi. I have completed my <strong>Master’s in Computer Applications (MCA) </strong>
            from <strong>Vidya Academy of Science and Technology, Thrissur</strong>. I'm an aspiring Developer,
            wanting to gain employment in a company that offers consistently positive atmosphere to learn and implement new technologies.
          </Typography>

          <Box
            component="img"
            src="https://user-images.githubusercontent.com/74038190/241765453-85cb9521-97c0-4a65-9358-7db8099fac7f.gif"
            alt="Animated GIF"
            sx={{
              width: { xs: '250px', md: '400px' },
              height: { xs: '250px', md: '400px' },
              borderRadius: '50%',
              objectFit: 'cover',
              mx: 'auto',
            }}
          />
        </Box>
      </Box>

      {/* SKILLSET SECTION */}
      <Box sx={{ textAlign: 'center', px: { xs: 4, md: 20 },pb:15 }}>
        <Typography
          variant="h3"
          sx={{ mb: 10, fontWeight: 'bold', color: accentColor }}
        >
          PROFESSIONAL SKILLSET
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 5,
          }}
        >
          {[
            { icon: <FaReact color="#61DBFB" size={30} />, label: 'React.js' },
            { icon: <FaNodeJs color="#3C873A" size={30} />, label: 'Node.js' },
            { icon: <SiMongodb color="#4DB33D" size={30} />, label: 'MongoDB' },
            { icon: <IoLogoJavascript color="#F7DF1E" size={30} />, label: 'JavaScript' },
            { icon: <FaAngular color="#DD0031" size={30} />, label: 'Angular' },
            { icon: <SiExpress color="#000000" size={30} />, label: 'Express' },
          ].map((item, index) => (
            <Button
              key={index}
              variant="outlined"
              sx={{
                borderColor: accentColor,
                borderRadius: 3,
                textTransform: 'none',
                fontWeight: 'bold',
                color: textColor,
                fontSize: { xs: '0.9rem', md: '1.2rem' },
                px: 3,
                py: 1.5,
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: accentColor,
                  color: '#fff',
                  borderColor: accentColor,
                },
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              {item.icon} {item.label}
            </Button>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default UserCard;
