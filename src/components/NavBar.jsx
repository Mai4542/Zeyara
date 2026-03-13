import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemText, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import logo from "../assets/logo.png";

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = ["Home", "Products", "Cart", "About", "Contact Us"];

  const drawer = (
    <Box sx={{ width: 250, height: "100%", background: "#2d2f36", color: "#fff" }}>
      <Box sx={{ display: "flex", justifyContent: "flex-end", p: 2 }}>
        <IconButton onClick={handleDrawerToggle} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem button key={item} onClick={handleDrawerToggle}>
            <ListItemText 
              primary={item} 
              sx={{ 
                textAlign: "center",
                "& .MuiListItemText-primary": {
                  fontFamily: "Poppins",
                  color: "#fff"
                }
              }} 
            />
          </ListItem>
        ))}
        <ListItem>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, width: "100%" }}>
            <Button
              variant="outlined"
              fullWidth
              sx={{ 
                color: "black", 
                borderColor: "#fff",
                textTransform: "none",
                fontFamily: "Poppins",
                backgroundColor: "#FAF2EF",
                
                "&:hover": {
                  backgroundColor: "#e5ddd8"
                }
              }}
            >
              Log In
            </Button>
            <Button
              variant="contained"
              fullWidth
              sx={{ 
                background: "#DFD2CA", 
                color: "#000",
                textTransform: "none",
                fontFamily: "Poppins",
                "&:hover": {
                  background: "#cfc0b8"
                }
              }}
            >
              Get Started
            </Button>
          </Box>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <AppBar position="static" sx={{ background: "#2d2f36" }}>
      <Toolbar sx={{ 
        display: "flex", 
        justifyContent: "space-between",
        padding: { xs: "10px 20px", sm: "10px 30px", md: "5px 40px" }
      }}>
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <img 
            src={logo} 
            alt="logo" 
            style={{ 
              width: isMobile ? "80px" : "100px",
              height: "auto"
            }} 
          />
        </Box>

        {/* Desktop Menu */}
        {!isMobile && (
          <>
            <Box sx={{ display: "flex", gap: { md: 2, lg: 4 } }}>
              {menuItems.map((item) => (
                <Button 
                  key={item}
                  sx={{ 
                    color: "#fff",
                    textTransform: "none",
                    fontFamily: "Poppins",
                    fontSize: { md: "0.9rem", lg: "1rem" },
                    whiteSpace: "nowrap",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.1)"
                    }
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="outlined"
                sx={{ 
                  color: "#000",
                  borderColor: "#fff",
                  textTransform: "none",
                  fontFamily: "Poppins",
                  backgroundColor: "#FAF2EF",
                  fontSize: { md: "0.9rem", lg: "1rem" },
                  padding: { md: "4px 12px", lg: "6px 16px" },
                  whiteSpace: "nowrap",
                  "&:hover": {
                    backgroundColor: "#e5ddd8",
                    borderColor: "#fff"
                  }
                }}
              >
                Log In
              </Button>
              <Button
                variant="contained"
                sx={{ 
                  background: "#DFD2CA", 
                  color: "#000",
                  textTransform: "none",
                  fontFamily: "Poppins",
                  fontSize: { md: "0.9rem", lg: "1rem" },
                  padding: { md: "4px 12px", lg: "6px 16px" },
                  whiteSpace: "nowrap",
                  "&:hover": {
                    background: "#cfc0b8"
                  }
                }}
              >
                Get Started
              </Button>
            </Box>
          </>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ color: "#fff" }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          anchor="right"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { 
              boxSizing: "border-box", 
              width: 250,
              backgroundColor: "#2d2f36"
            },
          }}
        >
          {drawer}
        </Drawer>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;