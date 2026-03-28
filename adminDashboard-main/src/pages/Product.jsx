import React from 'react'
import { Box, Typography,Rating,Card } from '@mui/material'
import right from '../Assets/Right.jpg';
import left from '../Assets/Left.jpg';
import { useProducts } from '../context/ProductContext';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
const Product = () => {
    const { products, handleToggleFavorite } = useProducts();

  return (
    <Box sx={{maxWidth: '100%', minWidth: '100%', minHeight: '100%', height: 'auto', background: '#F5F6FA', boxSizing: 'border-box', display: 'flex',flexDirection:'column', alignItems: 'center', overflowY: 'scroll',
      scrollbarWidth: 'none', // Firefox
      '&::-webkit-scrollbar': {
        display: 'none', // Chrome, Safari, Opera
      }}}>
        <Typography sx={{width:'95%',fontSize:'28px',fontWeight:'700',textAlign:'start',py:'10px'}}>Products</Typography>
     <Box
        sx={{
          width: '95%',
          py: '15px',
          background: 'transparent',
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(auto-fit, minmax(150px, 1fr))',
            sm: 'repeat(auto-fit, minmax(200px, 1fr))',
            md: 'repeat(auto-fit, minmax(250px, 1fr))',
            lg: 'repeat(3, minmax(200px, 1fr))'
          },
          gap: '8px',
          gridAutoRows: 'minmax(250px, 35vh)',
          boxSizing: 'border-box',
          overflowY: 'scroll',
          scrollbarWidth: 'none', // Firefox
          '&::-webkit-scrollbar': {
            display: 'none', // Chrome, Safari, Opera
          },

        }}
      >
        {products?.map((data) => (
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
                  style={{ minWidth: '70%', maxHeight: '100px', objectFit: 'contain',borderRadius:'10px' }}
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
                  onClick={()=>{handleToggleFavorite(data)}}
                  sx={{
                    position: 'absolute',
                    cursor: 'pointer',
                    transition: 'color 0.3s',
                    color:data.favorites?"red":"black",
                    right: '20px',
                    top: '25px',
                  }}
                >
                   <FavoriteBorderIcon   />
                </Box>
              </Box>
            </Box>
          </Card>
        ))}
      </Box>
    </Box>
  )
}

export default Product
