import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Container,
  Avatar,
  Rating
} from '@mui/material';
import jehad  from '../assets/jehad.jpg';

const TestimonialCard = ({ name, rating, text, image }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        borderRadius: '8px',
        transition: 'transform 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
        }
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            src={image}
            alt={name}
            sx={{
              width: 50,
              height: 50,
              mr: 2,
              bgcolor: '#f0f0f0'
            }}
          />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
              {name}
            </Typography>
            <Rating value={rating} readOnly size="small" />
          </Box>
        </Box>
        <Typography
          variant="body2"
          color="textSecondary"
          sx={{
            lineHeight: 1.6,
            color: '#666'
          }}
        >
          {text}
        </Typography>
      </CardContent>
    </Card>
  );
};

const TestimonialsSection = ({ testimonials = [] }) => {
  const defaultTestimonials = [
    {
      id: 1,
      name: 'Jehad',
      rating: 5,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      image: jehad
    },
    {
      id: 2,
      name: 'Jehad',
      rating: 5,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      image: jehad
    },
    {
      id: 3,
      name: 'Jehad',
      rating: 5,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      image: jehad
    }
  ];

  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <Box sx={{  backgroundColor: '#fafafa', px: 3 }}>
      <Box>
        <Typography
          variant="h4"
          sx={{
            textAlign: 'center',
            fontWeight: 700,
            mb: 6,
            color: '#1a1a1a'
          }}
        >
          Testimonials
        </Typography>
        <Grid 
  container 
  spacing={2} 
  sx={{
    maxWidth: '1500px', 
    mx: 'auto',
  }}
>
  {displayTestimonials.map((testimonial) => (
    <Grid 
      item
      xs={12} 
      sm={6}   
      md={4}    
      key={testimonial.id}
      sx={{
        display: 'flex',
        justifyContent: 'center',
       
        margin: 'auto',
      }}
      
    >
      <Box sx={{ width: '100%', maxWidth: '470px' }}> 
        <TestimonialCard
          name={testimonial.name}
          rating={testimonial.rating}
          text={testimonial.text}
          image={testimonial.image}
          sx={{
            height: 'auto',
            minHeight: '200px',
            maxHeight: '280px',
            border: '2px solid #DFD2CA',
            width: '100%',
            '& .MuiCardContent-root': {
              py: 2,
            },
            '& img': {
              width: '60px',
              height: '60px',
            },
            

          }}
        />
      </Box>
    </Grid>
  ))}
</Grid>
        </Box>
    </Box>
  );
};

export default TestimonialsSection;
