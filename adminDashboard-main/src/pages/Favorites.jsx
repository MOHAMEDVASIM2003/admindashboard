import React, { useState } from 'react';
import { Box, Card, Typography, Rating } from '@mui/material';
import { useProducts } from '../context/ProductContext';
import right from '../Assets/Right.jpg';
import left from '../Assets/Left.jpg';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const Favorites = () => {
  const { favorites, handleToggleFavorite } = useProducts();
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <Box sx={{
      maxWidth: '100%', minWidth: '100%', minHeight: '100%', height: 'auto', background: '#F5F6FA', boxSizing: 'border-box', display: 'flex',flexDirection:'column', alignItems: 'center', overflowY: 'scroll',
      scrollbarWidth: 'none', // Firefox
      '&::-webkit-scrollbar': {
        display: 'none', // Chrome, Safari, Opera
      },
    }}>
      <Typography sx={{fontSize:"28px",fontWieght:"700",textAlign:'start',width:'95%',py:'10px'}}>Favorite</Typography>
      <Box
        sx={{
          width: '95%',
          py: '10px',
          background: 'transparent',
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(auto-fit, minmax(150px, 1fr))',
            sm: 'repeat(auto-fit, minmax(200px, 1fr))',
            md: 'repeat(auto-fit, minmax(250px, 1fr))',
            lg: 'repeat(3, minmax(200px, 1fr))'
          },
          gap: '8px',
          gridAutoRows: 'minmax(250px, 50%)',
          boxSizing: 'border-box',
          overflowY: 'scroll',
          scrollbarWidth: 'none', // Firefox
          '&::-webkit-scrollbar': {
            display: 'none', // Chrome, Safari, Opera
          },

        }}
      >
        {favorites?.map((data) => (
          <Card
            sx={{
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
              borderRadius: '10px',
              overflow: 'hidden'
            }}
            key={data.id}
          >
            <Box
              sx={{
                width: '100%',
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                flexDirection: 'column',
                boxSizing: 'border-box',
                p: 1
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  height: '60%',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  position: 'relative',
                }}
              >
                <img
                  style={{ width: '10%', height: '30%', objectFit: 'contain' }}
                  src={left}
                  alt="left arrow"
                />
                <img
                  style={{ minWidth: '70%', maxHeight: '100px', objectFit: 'contain' }}
                  src={data.image}
                  alt="product"
                />
                <img
                  style={{ width: '10%', height: '30%', objectFit: 'contain' }}
                  src={right}
                  alt="right arrow"
                />
              </Box>
              <Box
                sx={{
                  width: '100%',
                  height: '40%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexDirection: 'column',
                  position: 'relative',
                  p: 1,
                }}
              >
                <Typography
                  sx={{ textAlign: 'start', fontSize: '16px', fontWeight: 'bold' }}
                >
                  {data.brand} {data.productName}
                </Typography>
                <Typography
                  sx={{
                    textAlign: 'start',
                    fontSize: '14px',
                    color: '#4880FF',
                    fontWeight: 'bold',
                  }}
                >
                  $ {data.price}
                </Typography>
                <Rating
                  sx={{ textAlign: 'start', width: '100%' }}
                  name="simple-controlled"
                  value={data.rating}
                  readOnly
                />
                <Box sx={{ textAlign: 'start' }}>
                  <button
                    style={{
                      width: 'fit-content',
                      height: 'fit-content',
                      padding: '8px',
                      borderRadius: '8px',
                      border: 'none',
                      background: '#E2EAF8',
                      fontSize: '12px',
                      fontWeight: '700',
                    }}
                  >
                    Edit product
                  </button>
                </Box>
                <Box
                  onClick={() => handleToggleFavorite(data)}
                  onMouseEnter={() => setHoveredCard(data._id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  sx={{
                    position: 'absolute',
                    cursor: 'pointer',
                    transition: 'color 0.3s',
                    color: hoveredCard === data._id ? '#ff3d47' : 'red',
                    right: '20px',
                    top: '25px',
                  }}
                >
                  {hoveredCard === data._id ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </Box>
              </Box>
            </Box>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Favorites;
