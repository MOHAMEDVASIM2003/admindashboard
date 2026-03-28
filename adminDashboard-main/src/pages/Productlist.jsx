import React, { useEffect, useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, IconButton } from '@mui/material';
import { Edit, Delete, SearchCheckIcon } from 'lucide-react';
import '../Styles/productstyle.css';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { fetchAllProducts, insertProduct } from '../api/apiService';
// Colors array with name and hex code mappings
const colors = [
  { name: 'red', hex: '#FF0000' },
  { name: 'black', hex: '#000000' },
  { name: 'blue', hex: '#0000FF' },
  { name: 'green', hex: '#008000' },
  { name: 'white', hex: '#FFFFFF' }
];

const ProductList = () => {
  const [selectedColor, setSelectedColor] = useState([]);
  const [rating, setRating] = useState(0);
  const [category, setCategory] = useState('');
  const [type, setType] = useState('');
  const [brand, setBrand] = useState('');
  const [productName, setProductName] = useState('');
  const [piece, setPiece] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null); // Store File object
  const [imagePreview, setImagePreview] = useState(''); // For preview
  const [visible, setVisible] = useState(false);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(5);
  const [afteradd, setafteradd] = useState(false);

  // Handle color selection (toggle multiple colors)
  const handleColorSelect = (colorName) => {
    setSelectedColor((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  // Handle image upload
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file); // Store the raw File object
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImagePreview(ev.target.result); // Store Data URL for preview
      };
      reader.readAsDataURL(file);
    } else {
      setImage(null);
      setImagePreview('');
    }
  };

  // Reset form
  const resetForm = () => {
    setSelectedColor([]);
    setRating(0);
    setCategory('');
    setType('');
    setBrand('');
    setProductName('');
    setPiece('');
    setPrice('');
    setImage(null);
    setImagePreview('');
    setVisible(false);
  };

  // Handle add product
  const handleAddProduct = async () => {
    if (!category || !type || !brand || !productName || !piece || !price || !selectedColor.length || !image || !rating) {
      alert('Please fill all required fields and select an image');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('category', category);
      formData.append('type', type);
      formData.append('brand', brand);
      formData.append('productName', productName);
      formData.append('piece', piece);
      formData.append('price', price);
      formData.append('selectedColor', JSON.stringify(selectedColor));
      formData.append('rating', rating);
      formData.append('image', image);

      const response = await insertProduct(formData);

      if (response === "success") {
        alert("Product added");
        setafteradd(prev => !prev);
        resetForm();
      }
    } catch (error) {
      console.error('Error adding product:', error);
      alert(error.response?.data?.error || 'An error occurred while adding the product');
    }
  };




  const handleDelete = (productName) => {
    console.error('Error adding product:');

  };

  const handleEdit = (product) => {
    console.log('Edit product:', product);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleAddBoxVisible = () => {
    setVisible((prev) => !prev);
  };

  const displayedProducts = products.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  useEffect(() => {
    fetchAllProducts()
      .then(data => {
        setProducts(data)
      })
  }, [afteradd])
  return (
    <Box sx={{ width: '100%', height: "100%", boxSizing: 'border-box', position: 'relative', background: '#F5F6FA' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',paddingY:'10px' }}>
        <Typography
          variant="h4"
          sx={{
            color: '#1a202c',
            fontWeight: 'bold',
            fontSize: '1.8rem',
            textAlign: 'start',
            px: '25px'
          }}
        >
          Product List
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Box sx={{p:'4px',border:'1px solid black',width:'fit-content',height:'fit-content',display:'flex',alignItems:'center',borderRadius:'20px'}}>
            <SearchCheckIcon size={"10px"} sx={{fontSize:"5px"}}/>
            <input
              type="text"
              placeholder="Search products..."
              style={{
                background:'transparent',
                fontSize: '0.85rem',
                borderRadius: '4px',
                border: 'none',
                outline: 'none',
              }}
            />
          </Box>
          <button
            style={{
              backgroundColor: '#1976d2',
              color: '#fff',
              border:'none',
              p:'10px',
              marginRight: '10px',
              fontSize: '1rem',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
            onClick={handleAddBoxVisible}
          >
            Add Product
          </button>
        </Box>
      </Box>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            width: '35vw',
            height: '60vh',
            overflowY: 'auto',
            top: '10%',
            right: '10px',
            padding: '16px',
            background: '#fff',
            border: '1px solid #ccc',
            borderRadius: '6px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            zIndex: 10
          }}
        >
          <h3 style={{ fontWeight: 'bold', marginBottom: '12px' }}>Add New Product</h3>
          <input
            placeholder="Category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              width: '90%',
              padding: '8px',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <input
            placeholder="Type"
            type="text"
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{
              width: '90%',
              padding: '8px',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <input
            placeholder="Brand"
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            style={{
              width: '90%',
              padding: '8px',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <input
            placeholder="Product Name"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            style={{
              width: '90%',
              padding: '8px',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <input
            placeholder="Pieces"
            type="number"
            value={piece}
            onChange={(e) => setPiece(e.target.value)}
            style={{
              width: '90%',
              padding: '8px',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          <input
            placeholder="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{
              width: '90%',
              padding: '8px',
              marginBottom: '10px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
          />
          {/* Color Selection */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px' }}>Select Colors</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
              {colors.map((color, idx) => (
                <div
                  key={idx}
                  onClick={() => handleColorSelect(color.name)}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: color.hex,
                    border: selectedColor.includes(color.name) ? '2px solid #333' : '1px solid #ccc',
                    cursor: 'pointer'
                  }}
                />
              ))}
            </div>
          </div>
          {/* Image Upload */}
          <div style={{ marginBottom: '10px' }}>
            <label>Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'block', marginTop: '4px' }}
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                style={{ width: '100px', height: '100px', marginTop: '8px', objectFit: 'cover' }}
              />
            )}
          </div>
          {/* Star Rating */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '14px' }}>Rating</label>
            <div>
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  size={"15px"}
                  color={i < rating ? '#ffc107' : '#e4e5e9'}
                  onClick={() => setRating(i + 1)}
                  style={{ cursor: 'pointer', marginRight: 4 }}
                />
              ))}
            </div>
          </div>
          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button
              onClick={resetForm}
              style={{ background: 'none', border: 'none', color: '#007BFF', cursor: 'pointer' }}
            >
              CANCEL
            </button>
            <button
              onClick={handleAddProduct}
              style={{
                padding: '8px 16px',
                background: '#007BFF',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              ADD PRODUCT
            </button>
          </div>
        </motion.div>
      )}
      <TableContainer component={Paper} sx={{ flexShrink:0,height: '76%',width:'97%', overflowY: 'auto',m:'auto'}}>
        <Table className="product-table" stickyHeader sx={{flex:1,width:'100%',height:'100%'}}>
          <TableHead sx={{width:'100%',height:'20%'}}>
            <TableRow>
              <TableCell sx={{ padding: '6px', fontSize: '1rem', width: '15%',fontWeight:'700' }}>Image</TableCell>
              <TableCell sx={{ padding: '6px', fontSize: '1rem', width: '18%',fontWeight:'700' }}>Product Name</TableCell>
              <TableCell sx={{ padding: '6px', fontSize: '1rem', width: '17%',fontWeight:'700' }}>Category</TableCell>
              <TableCell sx={{ padding: '6px', fontSize: '1rem', width: '10%',fontWeight:'700' }}>Price</TableCell>
              <TableCell sx={{ padding: '6px', fontSize: '1rem', width: '10%',fontWeight:'700' }}>Stock</TableCell>
              <TableCell sx={{ padding: '6px', fontSize: '1rem', width: '20%',fontWeight:'700' }}>Available Colors</TableCell>
              <TableCell sx={{ padding: '6px', fontSize: '1rem',fontWeight:'700', width: '10%',textAlign:'center' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody sx={{width:'100%',height:'80%'}}>
            {displayedProducts.map((product, index) => (
              <TableRow key={index} sx={{height:'20%',width:'100%'}}>
                <TableCell sx={{ padding: '4px',width: '15%' }}>
                  <img
                    src={product.image}
                    alt={"product"}

                    style={{ width: '70px', height: '50px',borderRadius:'10px' }}

                  />
                </TableCell>
                <TableCell sx={{ padding: '6px', fontSize: '0.8rem' }}>{product.productName}</TableCell>
                <TableCell sx={{ padding: '6px', fontSize: '0.8rem' }}>{product.category}</TableCell>
                <TableCell sx={{ padding: '6px', fontSize: '0.8rem' }}>{product.price}</TableCell>
                <TableCell sx={{ padding: '6px', fontSize: '0.8rem' }}>{product.piece}</TableCell>
                <TableCell sx={{ padding: '6px' }}>
                  <div className="product-colors">
                    {product.selectedColor?.map((color, idx) => (
                      <div
                        key={idx}
                        className="color-swatch"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </TableCell>
                <TableCell sx={{ padding: '6px' }}>

                 <Box sx={{px:'10px',background:'#F5F6FA',display:'flex',flexDirection:'row',height:'fit-content',borderRadius:'10px'}}>
                   <Box sx={{borderRight:'1px solid black'}}>
                    <IconButton onClick={() => handleEdit(product)} size="small" sx={{mr:'5px'}}>
                    <Edit size={"20px"}sx={{fontSize:'10px'}} className="action-icon" />
                  </IconButton>
                   </Box>
                  <IconButton onClick={() => handleDelete(product.productName)} size="small">
                    <Delete className="action-icon" />
                  </IconButton>
                 </Box>
                </TableCell>
              </TableRow>
            ))}
            {displayedProducts.length < rowsPerPage &&
                Array.from({ length: rowsPerPage - displayedProducts.length }).map((_, index) => (
                  <TableRow
                    key={`empty-${index}`}
                    sx={{
                      height: `${100 / rowsPerPage}%`, // Same height as other rows
                      display: 'table-row',
                    }}
                  >
                    <TableCell colSpan={7} sx={{ padding: '6px', border: 0 }} />
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={products.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5]}
        labelRowsPerPage=""
        sx={{ marginTop: '6px' }}
      />
    </Box>
  );
};

export default ProductList;