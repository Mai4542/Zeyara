import React from 'react'
import { Box, Grid, Typography, Card, CardContent,useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import businessIcon from "../assets/business.png";
import busIcon from "../assets/bus.png";
import cubeIcon from "../assets/cube.png";

import im1 from "../assets/im1.jpg";
import im2 from "../assets/im2.png";
import im3 from "../assets/im1.jpg";

const features = [
  {
    icon: businessIcon,
    title: "Expert Customer Support",
    desc: "Our friendly support team is available 24/7 to assist you with any inquiries or issues.",
  },
  {
    icon: busIcon,
    title: "Fast & Free Shipping",
    desc: "Enjoy free shipping on orders over $50, with fast delivery to your doorstep.",
  },
  {
    icon: cubeIcon,
    title: "Easy Returns & Exchanges",
    desc: "Shop with confidence! We offer hassle-free returns and exchanges within 30 days.",
  },
];

const categories = [
   im1 ,
   im2 ,
  im3 ,
];

const FeaturesCategories = () => {
    const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  return (
    <>
    <Box sx={{ background: "#f5f5f5", pt: 8 }}>

    
         <Grid 
        container 
        
        sx={{
          px: { xs: 2, sm: 4, md: 8 }, 
        }}
      >
        {features.map((item, index) => (
        <Grid 
            item 
            xs={4} 
            sm={4} 
            md={4}  
            key={index}
            sx={{
              width: { xs: "100%", sm: "100%", md: "33.33%" },
              cursor: "pointer",
              transition: "transform 0.3s ease",
              margin: "auto",
              "&:hover": {
                transform: "scale(1.02)",
                zIndex: 1
              },
              p: 1
            }}
          >
  <Card sx={{ p: 3, borderRadius: 3, boxShadow: 3, height: "100%" }}>
    <CardContent>
      <img
        src={item.icon}
        alt=""
        style={{ width: "40px", marginBottom: "10px" }}
      />
      <Typography fontWeight="bold" mb={1}>
        {item.title}
      </Typography>
      <Typography color="text.secondary">
        {item.desc}
      </Typography>
    </CardContent>
  </Card>
</Grid>
        ))}
      </Grid>

     
      <Typography
        variant="h4"
        textAlign="center"
        sx={{ fontWeight: "bold", mt: 6, mb: 2 ,fontFamily:"Poppins"}}
      >
        Categories
      </Typography>

     
           <Grid 
        container 
        spacing={0}
        sx={{
          px: { xs: 2, sm: 4, md: 8 }, 
        }}
      >
        {categories.map((category, index) => (
          <Grid 
            item 
            xs={4} 
            sm={4} 
            md={4}  
            key={index}
            sx={{
              width: { xs: "100%", sm: "100%", md: "33.33%" },
              cursor: "pointer",
              transition: "transform 0.3s ease",
              margin: "auto",
              "&:hover": {
                transform: "scale(1.02)",
                zIndex: 1
              },
              p: 1
            }}
          >
            <img
              src={category}
              alt={`Category ${index + 1}`}
              style={{
                width: "100%",
                height: isMobile ? "250px" : isTablet ? "300px" : "350px",
                objectFit: "cover",
                display: "block",
                borderRadius: "8px", 
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
              }}
            />
          </Grid>
        ))}
      </Grid>

      
     

    </Box>
     <Box sx={{ 
  background: "#FAF2EF", 
  minHeight: "120px", 
  height: "auto",
  py: { xs: 3, sm: 4 }, 
  display: "flex", 
  alignItems: "center", 
  justifyContent: "center"
}}>
  <Typography
    textAlign="center"
    sx={{
      maxWidth: 1200,
      px: { xs: 2, sm: 4, md: 8, lg: 10 }, 
      fontSize: { xs: 16, sm: 18, md: 20 },
      fontWeight: "bold",
      color: "#333",
      fontFamily: "Poppins",
      lineHeight: 1.5
    }}
  >
    Experience the future of shopping with our app, where innovative
    features and tailored services are designed to meet your needs.
  </Typography>
</Box>
      </>
  );
};

export default FeaturesCategories;