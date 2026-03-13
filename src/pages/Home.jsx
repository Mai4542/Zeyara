import React from "react";
import { Box, Typography, Button, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Navbar from "../components/NavBar";
import home from "../assets/home.png";
import FeaturesCategories from "../components/FeaturesCategories";
import PopularProducts from "../components/PopularProducts";
import TestimonialsSection from "../components/Testimonials";
import ContactUsSection from "../components/ContactUs";
import Footer from "../components/Footer";
const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  

  return (
    <>
      <Navbar />

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
           padding: {
            xs: "20px 20px 40px 20px",    
            sm: "30px 40px 50px 40px",     
            md: "40px 60px",                
            lg: "50px 110px"                 
          },
          background: "#d7c6bb",
         minHeight: { xs: "calc(100vh - 70px)", md: "calc(100vh - 80px)" },
          
          gap: { xs: 4, md: 6, lg: 8 },
          
        }}
      >
    
        <Box
          sx={{
            flex: { md: 1 },
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          <img
            src={home}
            alt="fashion"
            style={{
              width: "100%",
              maxWidth: isMobile ? "350px" : isTablet ? "450px" : "550px",
              height: "auto",
              marginLeft: isMobile ? 0 : isTablet ? "20px" : "50px",
              objectFit: "contain",
            }}
          />
        </Box>

        
        <Box
          sx={{
            flex: { md: 1 },
            maxWidth: { xs: "100%", md: "650px" },
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Typography
            variant={isMobile ? "h4" : isTablet ? "h3" : "h3"}
            sx={{
              marginBottom: { xs: 2, sm: 3 },
              fontFamily: "Paytone One",
              fontSize: {
                xs: "1.8rem",
                sm: "2.5rem",
                md: "3rem"
              },
              lineHeight: 1.2,
            }}
          >
            Elevate Your Style with Our Exclusive Collection
          </Typography>

          <Typography
            sx={{
              marginBottom: { xs: 3, sm: 4 },
              color: "#8D645D",
              fontFamily: "Poppins",
              fontSize: {
                xs: "16px",
                sm: "18px",
                md: "20px"
              },
              lineHeight: 1.6,
              paddingX: { xs: 2, sm: 0 },
            }}
          >
            Fashion-forward pieces crafted just for you. Where quality meets
            affordability. Transform your space with our curated selections.
          </Typography>

          <Button
            variant="contained"
            sx={{
              background: "#2d2f36",
              padding: {
                xs: "8px 20px",
                sm: "10px 25px",
                md: "10px 30px"
              },
              borderRadius: "8px",
              fontFamily: "Poppins",
              width: "150px",
              height: {
                xs: "45px",
                sm: "50px",
                md: "60px"
              },
              textTransform: "none",
              fontSize: {
                xs: "14px",
                sm: "15px",
                md: "16px"
              },
              "&:hover": {
                background: "#1a1c22"
              }
            }}
          >
            Shop Now
          </Button>
        </Box>
      </Box>

    
      {isMobile && (
        <Box sx={{ height: "20px", background: "#d7c6bb" }} />
      )}
      <FeaturesCategories />
      <PopularProducts/>
      <TestimonialsSection />
      <ContactUsSection/>
      <Footer />
    </>
  );
};

export default Home;