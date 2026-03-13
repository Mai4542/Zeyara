import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Stack,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  YouTube,
 
} from '@mui/icons-material';
import logo from '../assets/logo.png';

export default function Footer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const footerLinks = [
    {
      title: 'Main',
      links: ['Home', 'Services', 'Categories', 'About', 'Testimonials'],
    },
    {
      title: 'Products',
      links: [
        'Products',
        "Men's Fashion",
        "Women's Fashion",
        "Kids' Fashion",
      ],
    },
    {
      title: 'Support',
      links: ['Offers', 'Orders', 'Support'],
    },
    {
      title: 'Service',
      links: ['Shipping', 'Return & Exchange Policy', 'Contact Us', 'Address'],
    },
  ];

  const socialIcons = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Instagram, label: 'Instagram' },
    { icon: LinkedIn, label: 'LinkedIn' },
    { icon: YouTube, label: 'YouTube' },
   
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#2C2E33',
        color: '#ffffff',
        paddingTop: '60px',
        paddingBottom: '40px',
        marginTop: 'auto',
      }}
    >
      <Container maxWidth="lg">
      
        <Grid container spacing={4} sx={{ marginBottom: '40px' }}>
         
        <Grid
  item
  xs={12}
  sm={6}
  md={3}
  sx={{
    ml: { xs: 0, md: "-30px" },
    mr: { xs: 0, md: "70px" },
    display: "flex",
    justifyContent: { xs: "center", md: "flex-start" },
  }}
>
            <Box sx={{ textAlign: isMobile ? 'center' : 'left' }}>
                <img src={logo} alt="Logo" style={{ width: '100%', maxWidth: '200px' }} />
            </Box>
          </Grid>

        
          {footerLinks.map((column, index) => (
            <Grid item xs={6} sm={6} md={3} key={index}>
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    marginBottom: '16px',
                    fontSize: '0.95rem',
                    fontFamily: 'Poppins',
mr: { xs: 0, md: "120px" },
textAlign: { xs: "center", md: "left" }
                  }}
                >
                  {column.title}
                </Typography>
                <Stack spacing={1.5}>
                  {column.links.map((link, linkIndex) => (
                    <Link
                      key={linkIndex}
                      href="#"
                      sx={{
                        color: '#b0b0b0',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        transition: 'color 0.3s ease',
                        '&:hover': {
                          color: '#ffffff',
                        },
                      }}
                    >
                      {link}
                    </Link>
                  ))}
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>

      
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            paddingTop: '32px',
            
          }}
        >
          {socialIcons.map((social, index) => {
            const Icon = social.icon;
            return (
              <Link
                key={index}
                href="#"
                sx={{
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#444444',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <Icon sx={{ fontSize: '24px' }} />
              </Link>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}

