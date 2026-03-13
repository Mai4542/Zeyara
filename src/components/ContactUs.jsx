import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Link as MuiLink
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import contactImage from '../assets/contact.png';
import emailjs from '@emailjs/browser';

const ContactUsSection = () => {
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    phoneNumber: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const serviceID = 'service_ap8n8c6';
  const templateID = 'template_vwhin6i';
  const publicKey = 'RBPfmiU8fcLIsdK4y';

  emailjs.send(serviceID, templateID, formData, publicKey)
    .then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      setSubmitted(true);
      setFormData({
        userName: '',
        email: '',
        phoneNumber: '',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 2000);
    }, (err) => {
      console.error('FAILED...', err);
    });
};

  return (
    <Box sx={{ py: 8, backgroundColor: '#FAF2EF',mt:10 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          sx={{
            textAlign: 'center',
            fontWeight: 700,
            mb: 1,
            color: '#1a1a1a',
            fontFamily: 'Poppins'

          }}
        >
          Contact Us
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            color: '#666',
            mb: 6
          }}
        >
          Email, call or complete the form to can help you!
        </Typography>

        
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' }, 
            gap: 6, 
          }}
        >
        
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {contactImage ? (
              <Box
                component="img"
                src={contactImage}
                alt="Contact"
                sx={{
                  maxWidth: '100%',
                  height: 'auto',
                  maxHeight: '400px',
                  objectFit: 'contain'
                }}
              />
            ) : (
              <Box sx={{ textAlign: 'center', color: '#ccc' }}>
                <Typography variant="body1">
                  Image will be displayed here
                </Typography>
              </Box>
            )}

            <Box sx={{ mt: 4, display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
              <MuiLink
                href="mailto:info@smartsolution.com"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  color: '#666',
                  textDecoration: 'none',
                  '&:hover': { color: '#000' }
                }}
              >
                <EmailIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2">info@smartsolution.com</Typography>
              </MuiLink>

              <MuiLink
                href="tel:+20477448033"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  color: '#666',
                  textDecoration: 'none',
                  '&:hover': { color: '#000' }
                }}
              >
                <PhoneIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2">477 - 448 - 033</Typography>
              </MuiLink>
            </Box>
          </Box>

          
          <Box
            sx={{
              flex: 1,
            }}
            component="form"
            onSubmit={handleSubmit}
          >
            <Typography>User name</Typography>
            <TextField
              fullWidth
              label="User name"
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              required
              sx={{ mb: 2 }}
            />
            <Typography>E-mail</Typography>
            <TextField
              fullWidth
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              required
              sx={{ mb: 2 }}
            />
                <Typography>Phone Number</Typography>
            <TextField
              fullWidth
              label="Phone Number"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <Typography>Message</Typography>
            <TextField
              fullWidth
              label="how we can help you"
              name="message"
              value={formData.message}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              multiline
              rows={4}
              placeholder="How we can help you"
              required
              sx={{ mb: 3 }}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: '#1a1a1a',
                color: '#fff',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: '4px',
                '&:hover': { backgroundColor: '#333' }
              }}
            >
              Send Message
            </Button>

            {submitted && (
              <Typography
                variant="body2"
                sx={{ mt: 2, color: '#4caf50', fontWeight: 600 }}
              >
                ✓ Message sent successfully!
              </Typography>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactUsSection;