import { Box, Typography } from '@mui/material'
import React, { useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import cakeImg from '../assets/cake.png';
import yogaImg from '../assets/yoga.png';
import calcImg from '../assets/calc.png';
import bankImg from '../assets/banking.png';
import memImg from '../assets/mem.png';
import travelImg from '../assets/travel.png';
import { Link } from 'react-router-dom';

function Projects({ darkMode }) {
  const [projects, setProjects] = useState([
    { id: 1, image: cakeImg, title: 'Cake Shop Website', description: 'CakeShop Website is a static web project built with HTML, CSS, and AOS animations, showcasing an elegant cake shop design. It features a banner with call-to-action, product listings with hover effects, category exploration, and a structured footer.',
      github: "https://github.com/Kavyasrinivas11/Cake-Website",demo: "https://cake-website-rho.vercel.app/"},
    { id: 2, image:yogaImg , title: 'Yoga Website', description:'A serene and responsive yoga website built using Tailwind CSS, focusing on simplicity, balance, and wellness through design.Tailwind-powered transitions and hover effects with sections for About, Classes, Demo Session & Booking.Peaceful visuals and intuitive UI for a soothing user experience',
      github: "https://github.com/Kavyasrinivas11/Yoga-Website",demo: " https://kavyasrinivas11.github.io/Yoga-Website/"},
    { id: 3, image:calcImg , title: 'Calculator', description:'A responsive calculator built using HTML, CSS (Bootstrap), and JavaScript. It performs basic arithmetic operations like addition, subtraction, multiplication, and division — all wrapped in a clean, modern UI.',
      github: "https://github.com/Kavyasrinivas11/Calculator",demo: "https://kavyasrinivas11.github.io/Calculator/"},
    { id: 4, image: bankImg, title: 'Banking Website', description:'MyBank is a fully responsive online banking system built using HTML, CSS, JavaScript, Bootstrap, and LocalStorage to simulate a real-world banking experience. The application features secure user authentication, allowing users to register and log in using their account number and password, with all data handled safely through LocalStorage.',
    github: "https://github.com/Kavyasrinivas11/Banking-Website",demo: "https://kavyasrinivas11.github.io/Banking-Website/"},
    { id: 5, image:memImg, title: 'Memory Game', description:'A fun and interactive Memory Card Matching Game built using React.The goal of the game is simple — flip two cards at a time and find all matching pairs with the fewest moves possible.This project is a great way to practice React hooks, state management, and component-based design.',
      github: "https://github.com/Kavyasrinivas11/Memory-Game",demo: "https://memory-game-kavya.netlify.app"},
    { id: 6, image: travelImg, title: 'Travel Wishlist Tracker', description:'A Travel Wishlist Tracker is a personal travel companion app where users can plan, track, and celebrate their journeys — from dream destinations to completed adventures, with helpful tools like search and PDF export.',
      github: "https://github.com/Kavyasrinivas11/TravelWebsiteBackend",demo: "https://travel-wishlist-tracker-kavya.netlify.app"
     },
  ]);

  return (
    <div style={{ background: darkMode ? ' #002850ff' : '#f2f2f2', transition: '0.3s' }}>
      <Box  sx={{    px: 4,  py: { xs: 10, md: 20 }  }}>
        
      <Typography variant='h3' sx={{textAlign: 'center',pt:{xs:10,md: 5}, fontWeight: 'bold',fontSize:{ xs:"2rem",md:"3rem"},
            color: darkMode ? '#bbb' : '#000'   }}  >
          My Recent Works
        </Typography>

        <Typography variant='h5' sx={{textAlign:'center',mt:{xs:2,md:5},fontSize:{xs:"1.1rem",md:"1.6rem"},
        color:darkMode?'#bbb':'#555'   }}  >
          Here are a few projects I've worked on recently
        </Typography>

        <Box sx={{display: "flex",flexWrap: "wrap", justifyContent: { xs: "center", md: "space-evenly" },columnGap:{ xs: 0, md: 6 },
            rowGap: { xs: 6, md: 15 },mt: { xs: 6, md: 8 },   mb: { xs: 6, md: 8 }  }}  >
          {projects.map((p) => (
            <Card  key={p.id} sx={{width: { xs: "90%", sm: "70%", md: "25%" },  height: { xs: "auto", md: 770 },
                borderRadius: "18px", background:'transparent', 
                boxShadow: darkMode ? "0 0 15px rgba(251, 246, 246, 0.35)" : "0 4px 20px rgba(0,0,0,0.1)", 
                transition: "0.4s ease",  cursor: "pointer",
              "&:hover":{transform:"translateY(-10px)",boxShadow: darkMode? "0 0 20px rgba(234, 224, 224, 0.82)":
                 "0 8px 28px rgba(0,0,0,0.2)",  }   }}>
              <Box sx={{ overflow: "hidden", borderRadius: "18px 18px 0 0" }}>
                <CardMedia component="img" sx={{height:{ xs: 180, sm: 220, md: 300 },objectFit:'contain',
                transition:"transform 0.5s ease",   "&:hover": {   transform: "scale(1.1)",  },     }}
                 image={p.image}alt={p.title}   />
              </Box>

              <CardContent>
                <Typography   gutterBottom  variant="h4" sx={{textAlign:'center',fontWeight:'bold',
                fontSize:{ xs:"1.6rem",md:"2.2rem"},color:darkMode?'#bbb':'#555',mb:3  }}>
                  {p.title}
                </Typography>

                <Typography variant="h6" sx={{color: darkMode?'lightgray':'#555',fontSize:{xs: "1rem", md: "1.2rem" }, mb: 3 }}>
                  {p.description}
                </Typography>
              </CardContent>

              <CardActions sx={{display: 'flex', flexDirection:{ xs: "column",md: "row" },justifyContent: 'center', gap: 3,pb: 3}} >
                <Link to={p.github}  target="_blank"   rel="noopener noreferrer" style={{ textDecoration: "none",width:'30%' }}  >
                  <Button size="large" fullWidth sx={{  fontSize:{ xs:'16px', md:'20px' }, color:darkMode?'black':'white',
                      backgroundColor:darkMode?'white':'black', textTransform: 'none', fontWeight: 'bold',
                      "&:hover": {  transform: "translateY(-5px)", boxShadow: darkMode  ? "0 0 20px rgba(234, 224, 224, 0.82)"
                          : "0 8px 28px rgba(0, 0, 0, 0.57)", }  }}  >
                    GitHub
                  </Button>
                </Link>

                <Link  to={p.demo}   target="_blank"  rel="noopener noreferrer" style={{ textDecoration: "none",width:'30%' }}  >
                  <Button  size="large"   fullWidth sx={{   fontSize:{ xs:'16px', md:'20px' },  color:darkMode?'black':'white',
                      backgroundColor:darkMode?'white':'black',   textTransform: 'none',fontWeight: 'bold',  "&:hover": {
                     transform: "translateY(-5px)",boxShadow:darkMode? "0 0 20px rgba(234, 224, 224, 0.82)" :
                      "0 8px 28px rgba(0, 0, 0, 0.57)",  }  }}   >
                    Demo
                  </Button>
                </Link>
              </CardActions>
            </Card>
          ))}
        </Box>
      </Box>
    </div>
  );
}

export default Projects;
