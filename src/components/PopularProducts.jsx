import React, { memo } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Rating,
  Stack,
  useTheme,
  useMediaQuery,
  Skeleton
} from "@mui/material";
import { alpha } from "@mui/material/styles";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import m1 from "../assets/m1.jpg";
import m2 from "../assets/m2.jpg";
import m3 from "../assets/m3.jpg";
import m4 from "../assets/m4.jpg";

const products = [
  {
    id: 1,
    name: "Jacket",
    color: "Black colour",
    price: 800,
    oldPrice: 200,
    rating: 5,
    image: m1
  },
  {
    id: 2,
    name: "Dress",
    color: "Pink colour",
    price: 800,
    oldPrice: null,
    rating: 5,
    image: m2
  },
  {
    id: 3,
    name: "Jacket",
    color: "Blue colour",
    price: 800,
    oldPrice: 200,
    rating: 5,
    image: m3
  },
  {
    id: 4,
    name: "Blouse",
    color: "White colour",
    price: 800,
    oldPrice: 200,
    rating: 5,
    image:  m4
  }
];
const CONSTANTS = {
  CURRENCY: "EGP",
  IMAGE_HEIGHT: { xs: 180, sm: 200, md: 220 },
  CARD_BORDER_RADIUS: 3, // 16px
  MAX_PRODUCTS: 4,
  ANIMATION_DURATION: 0.3
};


const ProductCard = memo(({ product, onAddToCart, onToggleFavorite, isFavorite }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Card
      sx={{
        borderRadius: CONSTANTS.CARD_BORDER_RADIUS,
        overflow: "hidden",
        boxShadow: theme.shadows[3],
       transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        width: '320px',
        height: '100%',
        backgroundColor: '#FAF2EF',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      ml: '20px',
        position: 'relative',
        "&:hover": {
          transform: isMobile ? 'none' : "translateY(-8px)",
          boxShadow: theme.shadows[8],
          "& .product-actions": {
            opacity: 1,
            transform: "translateY(0)"
          }
        }
      }}
    >
   
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          sx={{
            height: CONSTANTS.IMAGE_HEIGHT,
            borderRadius: CONSTANTS.CARD_BORDER_RADIUS,
            width: '90%',
            mx: 'auto',
            mt: '10px',
            objectFit: "cover",
            transition: 'transform 0.5s ease',
            '&:hover': {
              transform: isMobile ? 'none' : 'scale(1.05)'
            }
          }}
          image={product.image}
          alt={product.name}
          loading="lazy" 
        />
        
     
       
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
       
        <Stack 
          direction="row" 
          justifyContent="space-between" 
          alignItems="flex-start"
          spacing={1}
        >
          <Box sx={{ flex: 1 }}>
            <Typography 
              fontWeight="bold" 
              variant="subtitle1"
              sx={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: '100%'
              }}
            >
              {product.name}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5 }}
            >
              {product.color}
            </Typography>
          </Box>

          <Stack direction="row" spacing={0.5}>
            <IconButton 
              size="small" 
              sx={{ 
                bgcolor: alpha(theme.palette.error.main, 0.1),
                '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.2) }
              }}
              aria-label="see offer"
            >
              <LocalOfferIcon sx={{ fontSize: 18, color: 'error.main' }} />
            </IconButton>

            <IconButton 
              size="small"
              onClick={() => onToggleFavorite?.(product.id)}
              sx={{ 
                bgcolor: alpha(theme.palette.error.main, 0.1),
                '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.2) }
              }}
              aria-label="favorite"
            >
              {isFavorite ? (
                <FavoriteIcon sx={{ fontSize: 18, color: 'error.main' }} />
              ) : (
                <FavoriteBorderIcon sx={{ fontSize: 18, color: 'error.main' }} />
              )}
            </IconButton>
          </Stack>
        </Stack>

       
        <Box mt={1.5}>
          <Rating
            value={product.rating}
            readOnly
            size="small"
            precision={0.5}
            sx={{
              '& .MuiRating-iconFilled': {
                color: 'warning.main'
              }
            }}
          />
        </Box>

       
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mt: 2 }}
        >
          <Box>
            <Typography
              fontWeight="bold"
              color="error.main"
              variant="h6"
              component="span"
            >
              {CONSTANTS.CURRENCY} {product.price.toLocaleString()}
            </Typography>

            {product.oldPrice && (
              <Typography
                variant="body2"
                sx={{
                  textDecoration: "line-through",
                  color: "text.disabled",
                  ml: 1,
                  display: 'inline'
                }}
              >
                {CONSTANTS.CURRENCY} {product.oldPrice.toLocaleString()}
              </Typography>
            )}
          </Box>

          <IconButton 
            onClick={() => onAddToCart?.(product)}
            sx={{ 
              bgcolor: 'primary.main',
              color: 'white',
              '&:hover': { bgcolor: 'primary.dark' },
              transition: 'all 0.2s ease'
            }}
            size="small"
            aria-label="add to cart"
          >
            <ShoppingCartOutlinedIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
});

ProductCard.displayName = 'ProductCard';


const ProductCardSkeleton = () => (
  <Card sx={{ borderRadius: CONSTANTS.CARD_BORDER_RADIUS, overflow: 'hidden' }}>
    <Skeleton variant="rectangular" height={CONSTANTS.IMAGE_HEIGHT.md} />
    <CardContent>
      <Skeleton variant="text" width="60%" height={28} />
      <Skeleton variant="text" width="40%" height={20} />
      <Skeleton variant="text" width="80%" height={20} sx={{ mt: 2 }} />
    </CardContent>
  </Card>
);

export default function PopularProducts() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [favorites, setFavorites] = React.useState(new Set());
  const [loading, setLoading] = React.useState(false);

  const handleToggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  
  const handleAddToCart = (product) => {
    console.log('Added to cart:', product);
    
  };

 
  const handleSeeAll = () => {
    console.log('See all products');
   
  };

  return (
    <Box 
      component="section"
      sx={{ 
        bgcolor: 'grey.50', 
        py: { xs: 4, sm: 6, md: 8 }
      }}
    >
      <Container maxWidth="xl">
    
        <Typography
          variant={isMobile ? "h5" : "h4"}
          align="center"
          fontWeight="bold"
          sx={{ 
            mb: { xs: 3, sm: 4, md: 6 },
            position: 'relative',
            '&::after': {
              content: '""',
              display: 'block',
              width: { xs: '60px', sm: '80px' },
              height: '4px',
              bgcolor: 'error.main',
              mx: 'auto',
              mt: 2,
              borderRadius: 2
            }
          }}
        >
          Most Popular products
        </Typography>

        
        <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
          {loading ? (
          
            [...Array(CONSTANTS.MAX_PRODUCTS)].map((_, index) => (
              <Grid item xs={12} sm={6} md={3} key={`skeleton-${index}`}>
                <ProductCardSkeleton />
              </Grid>
            ))
          ) : (
            products.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <ProductCard 
                  product={product}
                  isFavorite={favorites.has(product.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToCart={handleAddToCart}
                />
              </Grid>
            ))
          )}
        </Grid>

     
        <Box textAlign="center" mt={{ xs: 4, sm: 5 }}>
          <Typography
            onClick={handleSeeAll}
            sx={{
              display: 'inline-block',
              textDecoration: "underline",
              cursor: "pointer",
              color: 'error.main',
              fontWeight: 'medium',
              fontSize: { xs: '0.9rem', sm: '1rem' },
              transition: 'all 0.2s ease',
              '&:hover': {
                color: 'error.dark',
                transform: 'translateX(4px)'
              },
              '&:active': {
                transform: 'translateX(2px)'
              }
            }}
          >
            See All 
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}