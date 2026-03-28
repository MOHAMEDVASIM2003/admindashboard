const Order = require('./Model/Orderdetail');
const Product = require('./Model/productdetail');

const pricePerUnit = {
  'digital product': 15000,
  'mobile': 25000,
  'fashion': 5000,
};

const orderSeedData = [
  { date: "21.5.2025", buy_detail: [
    { order_id: "1000", buyer_name: "john", buyer_address: "089 Kutch Green Apt. 448", status: "completed", buy_product_type: "digital product", buy_product_name: "fe6-700", count: 1 },
    { order_id: "1001", buyer_name: "Sarah Johnson", buyer_address: "123 Maple St, Springfield, IL", status: "completed", buy_product_type: "digital product", buy_product_name: "fe6-700", count: 1 },
    { order_id: "1002", buyer_name: "Michael Chen", buyer_address: "456 Oak Ave, Austin, TX", status: "pending", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy S23 Ultra", count: 2 },
    { order_id: "1003", buyer_name: "Emily Davis", buyer_address: "789 Pine Rd, Seattle, WA", status: "ongoing", buy_product_type: "digital product", buy_product_name: "Airpods pro", count: 3 },
    { order_id: "1004", buyer_name: "James Wilson", buyer_address: "321 Birch Ln, Denver, CO", status: "completed", buy_product_type: "mobile", buy_product_name: "iPhone 15 Pro Max", count: 1 },
    { order_id: "1005", buyer_name: "Olivia Brown", buyer_address: "654 Cedar Dr, Miami, FL", status: "pending", buy_product_type: "fashion", buy_product_name: "van hussey", count: 2 },
    { order_id: "1006", buyer_name: "Liam Martinez", buyer_address: "987 Elm St, Chicago, IL", status: "ongoing", buy_product_type: "digital product", buy_product_name: "sony-a7-iv", count: 1 },
    { order_id: "1007", buyer_name: "Sophia Lee", buyer_address: "147 Willow Ct, Boston, MA", status: "completed", buy_product_type: "mobile", buy_product_name: "OnePlus Nord CE 4", count: 2 },
    { order_id: "1008", buyer_name: "Ethan Taylor", buyer_address: "258 Spruce Way, Portland, OR", status: "pending", buy_product_type: "digital product", buy_product_name: "immortal pro", count: 4 },
    { order_id: "1009", buyer_name: "Ava Anderson", buyer_address: "369 Magnolia Blvd, Atlanta, GA", status: "ongoing", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy A55", count: 1 },
    { order_id: "1010", buyer_name: "Noah White", buyer_address: "741 Laurel St, San Diego, CA", status: "Rejected", buy_product_type: "digital product", buy_product_name: "camon-303v", count: 2 },
    { order_id: "1011", buyer_name: "Isabella Garcia", buyer_address: "852 Chestnut Ave, Phoenix, AZ", status: "pending", buy_product_type: "mobile", buy_product_name: "iPhone 13", count: 1 },
    { order_id: "1012", buyer_name: "Lucas Thompson", buyer_address: "963 Sycamore Rd, Houston, TX", status: "ongoing", buy_product_type: "digital product", buy_product_name: "unlimited call pro", count: 3 },
    { order_id: "1013", buyer_name: "Mia Rodriguez", buyer_address: "159 Poplar Dr, New York, NY", status: "completed", buy_product_type: "fashion", buy_product_name: "van hussey", count: 2 },
    { order_id: "1014", buyer_name: "Alexander Patel", buyer_address: "357 Aspen Ct, Los Angeles, CA", status: "Rejected", buy_product_type: "digital product", buy_product_name: "nikon-a7-iv", count: 1 },
    { order_id: "1015", buyer_name: "Charlotte Kim", buyer_address: "468 Hazel Ln, Dallas, TX", status: "ongoing", buy_product_type: "mobile", buy_product_name: "OnePlus 12R", count: 2 },
  ]},
  { date: "22.5.2025", buy_detail: [
    { order_id: "1016", buyer_name: "Emma Watson", buyer_address: "231 Oakwood Dr, Orlando, FL", status: "completed", buy_product_type: "digital product", buy_product_name: "fe6-700", count: 1 },
    { order_id: "1017", buyer_name: "Daniel Kim", buyer_address: "564 Pine St, San Francisco, CA", status: "pending", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy S23 Ultra", count: 2 },
    { order_id: "1018", buyer_name: "Lily Nguyen", buyer_address: "897 Cedar Ave, Boston, MA", status: "Rejected", buy_product_type: "fashion", buy_product_name: "van hussey", count: 3 },
  ]},
  { date: "23.5.2025", buy_detail: [
    { order_id: "1019", buyer_name: "Jacob Lee", buyer_address: "123 Elm St, Chicago, IL", status: "completed", buy_product_type: "mobile", buy_product_name: "iPhone 15 Pro Max", count: 1 },
    { order_id: "1020", buyer_name: "Sophie Brown", buyer_address: "456 Maple Rd, Seattle, WA", status: "pending", buy_product_type: "digital product", buy_product_name: "Airpods pro", count: 2 },
    { order_id: "1021", buyer_name: "Ethan Davis", buyer_address: "789 Birch Ln, Miami, FL", status: "ongoing", buy_product_type: "mobile", buy_product_name: "OnePlus 12R", count: 1 },
  ]},
  { date: "24.5.2025", buy_detail: [
    { order_id: "1022", buyer_name: "Ava Taylor", buyer_address: "321 Spruce Way, Denver, CO", status: "Rejected", buy_product_type: "digital product", buy_product_name: "sony-a7-iv", count: 1 },
    { order_id: "1023", buyer_name: "Noah Martinez", buyer_address: "654 Willow Ct, Atlanta, GA", status: "pending", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy A55", count: 2 },
    { order_id: "1024", buyer_name: "Isabella White", buyer_address: "987 Laurel St, Phoenix, AZ", status: "ongoing", buy_product_type: "digital product", buy_product_name: "camon-303v", count: 3 },
    { order_id: "1025", buyer_name: "Lucas Garcia", buyer_address: "147 Chestnut Ave, Houston, TX", status: "completed", buy_product_type: "fashion", buy_product_name: "van hussey", count: 2 },
  ]},
  { date: "25.5.2025", buy_detail: [
    { order_id: "1026", buyer_name: "Mia Thompson", buyer_address: "258 Poplar Dr, New York, NY", status: "Rejected", buy_product_type: "digital product", buy_product_name: "immortal pro", count: 1 },
    { order_id: "1027", buyer_name: "Alexander Patel", buyer_address: "369 Hazel Ln, Los Angeles, CA", status: "ongoing", buy_product_type: "mobile", buy_product_name: "iPhone 13", count: 2 },
    { order_id: "1028", buyer_name: "Charlotte Kim", buyer_address: "741 Sycamore Rd, Dallas, TX", status: "completed", buy_product_type: "digital product", buy_product_name: "unlimited call pro", count: 1 },
  ]},
  { date: "26.5.2025", buy_detail: [
    { order_id: "1029", buyer_name: "Olivia Harris", buyer_address: "852 Magnolia Blvd, San Diego, CA", status: "completed", buy_product_type: "mobile", buy_product_name: "OnePlus Nord CE 4", count: 2 },
    { order_id: "1030", buyer_name: "William Clark", buyer_address: "963 Oakwood Dr, Orlando, FL", status: "pending", buy_product_type: "digital product", buy_product_name: "nikon-a7-iv", count: 1 },
    { order_id: "1031", buyer_name: "Sophia Lewis", buyer_address: "159 Pine St, San Francisco, CA", status: "ongoing", buy_product_type: "fashion", buy_product_name: "van hussey", count: 3 },
  ]},
  { date: "27.5.2025", buy_detail: [
    { order_id: "1032", buyer_name: "James Walker", buyer_address: "357 Cedar Ave, Boston, MA", status: "completed", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy S23 Ultra", count: 1 },
    { order_id: "1033", buyer_name: "Emma Young", buyer_address: "468 Elm St, Chicago, IL", status: "pending", buy_product_type: "digital product", buy_product_name: "fe6-700", count: 2 },
    { order_id: "1034", buyer_name: "Liam Hall", buyer_address: "741 Maple Rd, Seattle, WA", status: "ongoing", buy_product_type: "mobile", buy_product_name: "iPhone 15 Pro Max", count: 1 },
    { order_id: "1035", buyer_name: "Ava Allen", buyer_address: "852 Birch Ln, Miami, FL", status: "completed", buy_product_type: "digital product", buy_product_name: "Airpods pro", count: 3 },
  ]},
  { date: "28.5.2025", buy_detail: [
    { order_id: "1036", buyer_name: "Noah King", buyer_address: "963 Spruce Way, Denver, CO", status: "pending", buy_product_type: "mobile", buy_product_name: "OnePlus 12R", count: 2 },
    { order_id: "1037", buyer_name: "Isabella Wright", buyer_address: "147 Willow Ct, Atlanta, GA", status: "ongoing", buy_product_type: "digital product", buy_product_name: "sony-a7-iv", count: 1 },
    { order_id: "1038", buyer_name: "Lucas Scott", buyer_address: "258 Laurel St, Phoenix, AZ", status: "Rejected", buy_product_type: "fashion", buy_product_name: "van hussey", count: 2 },
  ]},
  { date: "29.5.2025", buy_detail: [
    { order_id: "1039", buyer_name: "Mia Green", buyer_address: "369 Chestnut Ave, Houston, TX", status: "completed", buy_product_type: "digital product", buy_product_name: "camon-303v", count: 1 },
    { order_id: "1040", buyer_name: "Alexander Baker", buyer_address: "741 Poplar Dr, New York, NY", status: "Rejected", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy A55", count: 2 },
    { order_id: "1041", buyer_name: "Charlotte Adams", buyer_address: "852 Hazel Ln, Los Angeles, CA", status: "ongoing", buy_product_type: "digital product", buy_product_name: "immortal pro", count: 3 },
  ]},
  { date: "30.5.2025", buy_detail: [
    { order_id: "1042", buyer_name: "Olivia Nelson", buyer_address: "963 Sycamore Rd, Dallas, TX", status: "completed", buy_product_type: "mobile", buy_product_name: "iPhone 13", count: 1 },
    { order_id: "1043", buyer_name: "William Carter", buyer_address: "159 Magnolia Blvd, San Diego, CA", status: "pending", buy_product_type: "digital product", buy_product_name: "unlimited call pro", count: 2 },
    { order_id: "1044", buyer_name: "Sophia Mitchell", buyer_address: "357 Oakwood Dr, Orlando, FL", status: "Rejected", buy_product_type: "mobile", buy_product_name: "OnePlus Nord CE 4", count: 1 },
    { order_id: "1045", buyer_name: "James Perez", buyer_address: "468 Pine St, San Francisco, CA", status: "completed", buy_product_type: "fashion", buy_product_name: "van hussey", count: 3 },
  ]},
  { date: "31.5.2025", buy_detail: [
    { order_id: "1046", buyer_name: "Emma Roberts", buyer_address: "741 Cedar Ave, Boston, MA", status: "pending", buy_product_type: "digital product", buy_product_name: "nikon-a7-iv", count: 1 },
    { order_id: "1047", buyer_name: "Liam Turner", buyer_address: "852 Elm St, Chicago, IL", status: "ongoing", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy S23 Ultra", count: 2 },
    { order_id: "1048", buyer_name: "Ava Phillips", buyer_address: "963 Maple Rd, Seattle, WA", status: "completed", buy_product_type: "digital product", buy_product_name: "fe6-700", count: 1 },
  ]},
  { date: "1.6.2025", buy_detail: [
    { order_id: "1049", buyer_name: "Noah Campbell", buyer_address: "147 Birch Ln, Miami, FL", status: "completed", buy_product_type: "mobile", buy_product_name: "iPhone 15 Pro Max", count: 1 },
    { order_id: "1050", buyer_name: "Isabella Parker", buyer_address: "258 Spruce Way, Denver, CO", status: "pending", buy_product_type: "digital product", buy_product_name: "Airpods pro", count: 2 },
    { order_id: "1051", buyer_name: "Lucas Evans", buyer_address: "369 Willow Ct, Atlanta, GA", status: "Rejected", buy_product_type: "mobile", buy_product_name: "OnePlus 12R", count: 3 },
  ]},
  { date: "2.6.2025", buy_detail: [
    { order_id: "1052", buyer_name: "Mia Stewart", buyer_address: "741 Laurel St, Phoenix, AZ", status: "completed", buy_product_type: "digital product", buy_product_name: "sony-a7-iv", count: 1 },
    { order_id: "1053", buyer_name: "Alexander Morris", buyer_address: "852 Chestnut Ave, Houston, TX", status: "pending", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy A55", count: 2 },
    { order_id: "1054", buyer_name: "Charlotte Reed", buyer_address: "963 Poplar Dr, New York, NY", status: "ongoing", buy_product_type: "fashion", buy_product_name: "van hussey", count: 1 },
    { order_id: "1055", buyer_name: "Olivia Cook", buyer_address: "159 Hazel Ln, Los Angeles, CA", status: "completed", buy_product_type: "digital product", buy_product_name: "camon-303v", count: 2 },
  ]},
  { date: "3.6.2025", buy_detail: [
    { order_id: "1056", buyer_name: "William Bailey", buyer_address: "357 Sycamore Rd, Dallas, TX", status: "pending", buy_product_type: "mobile", buy_product_name: "iPhone 13", count: 1 },
    { order_id: "1057", buyer_name: "Sophia Price", buyer_address: "468 Magnolia Blvd, San Diego, CA", status: "ongoing", buy_product_type: "digital product", buy_product_name: "immortal pro", count: 3 },
    { order_id: "1058", buyer_name: "James Ward", buyer_address: "741 Oakwood Dr, Orlando, FL", status: "completed", buy_product_type: "mobile", buy_product_name: "OnePlus Nord CE 4", count: 2 },
  ]},
  { date: "4.6.2025", buy_detail: [
    { order_id: "1059", buyer_name: "Emma Gray", buyer_address: "852 Pine St, San Francisco, CA", status: "completed", buy_product_type: "digital product", buy_product_name: "unlimited call pro", count: 1 },
    { order_id: "1060", buyer_name: "Liam Cooper", buyer_address: "963 Cedar Ave, Boston, MA", status: "pending", buy_product_type: "mobile", buy_product_name: "Samsung Galaxy S23 Ultra", count: 2 },
    { order_id: "1061", buyer_name: "Ava Hughes", buyer_address: "147 Elm St, Chicago, IL", status: "Rejected", buy_product_type: "digital product", buy_product_name: "nikon-a7-iv", count: 1 },
  ]},
];

const productSeedData = [
  { category: 'digital product', type: 'camera',   brand: 'Sony',      productName: 'Sony FE6-700',            piece: 2000, price: 20000,  selectedColor: ['black', 'silver'],         rating: 4, favorites: false, image: 'uploads/1750002446863-763098252.png' },
  { category: 'digital product', type: 'airpods',  brand: 'boAt',      productName: 'boAt Airpods Pro Plus',   piece: 1500, price: 3500,   selectedColor: ['black', 'white', 'blue'],  rating: 4, favorites: false, image: 'uploads/1750039889558-646306678.jpg' },
  { category: 'digital product', type: 'watch',    brand: 'Samsung',   productName: 'Samsung Galaxy Watch 6',  piece: 800,  price: 18000,  selectedColor: ['black', 'silver', 'gold'], rating: 5, favorites: true,  image: 'uploads/1750040167622-150794360.jpg' },
  { category: 'mobile',          type: 'android',  brand: 'Samsung',   productName: 'Samsung Galaxy S23',      piece: 500,  price: 74900,  selectedColor: ['black', 'green', 'cream'], rating: 5, favorites: false, image: 'uploads/1750041060196-418292393.jpg' },
  { category: 'digital product', type: 'laptop',   brand: 'Apple',     productName: 'MacBook Air M2',          piece: 300,  price: 114900, selectedColor: ['silver', 'space gray'],    rating: 5, favorites: true,  image: 'uploads/1750041266401-227715906.png' },
  { category: 'digital product', type: 'airpods',  brand: 'Sony',      productName: 'Sony WH-1000XM5',        piece: 600,  price: 22000,  selectedColor: ['black', 'silver'],         rating: 4, favorites: false, image: 'uploads/1750041369214-744822852.png' },
  { category: 'fashion',         type: 'clothing', brand: 'Van Heusen',productName: 'Van Heusen Formal Shirt', piece: 1200, price: 1999,   selectedColor: ['white', 'blue', 'grey'],   rating: 4, favorites: false, image: 'uploads/1750041436234-965288335.jpg' },
  { category: 'mobile',          type: 'android',  brand: 'OnePlus',   productName: 'OnePlus 12R',             piece: 450,  price: 39900,  selectedColor: ['black', 'blue'],           rating: 4, favorites: false, image: 'uploads/1750041618936-802324118.jpg' },
  { category: 'digital product', type: 'camera',   brand: 'Canon',     productName: 'Canon EOS R50',           piece: 350,  price: 64990,  selectedColor: ['black', 'white'],          rating: 5, favorites: false, image: 'uploads/1750041712718-90928337.jpg' },
  { category: 'digital product', type: 'watch',    brand: 'Apple',     productName: 'Apple Watch Series 9',    piece: 700,  price: 41900,  selectedColor: ['black', 'silver', 'red'],  rating: 5, favorites: true,  image: 'uploads/1750068083857-993725472.jpg' },
  { category: 'digital product', type: 'laptop',   brand: 'Dell',      productName: 'Dell XPS 15',             piece: 250,  price: 139900, selectedColor: ['silver', 'black'],         rating: 4, favorites: false, image: 'uploads/1750068159976-692318970.jpg' },
  { category: 'fashion',         type: 'clothing', brand: 'Zara',      productName: 'Zara Casual Jacket',      piece: 900,  price: 5999,   selectedColor: ['black', 'brown', 'navy'],  rating: 4, favorites: false, image: 'uploads/1750071923644-99563813.jpg'  },
];

async function runSeed() {
  try {
    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      const flat = orderSeedData.flatMap(group =>
        group.buy_detail.map(order => ({
          ...order,
          date: group.date,
          amount: (pricePerUnit[order.buy_product_type] || 10000) * order.count,
        }))
      );
      await Order.insertMany(flat);
      console.log(`✅ Seeded ${flat.length} orders`);
    } else {
      console.log(`⏩ Orders already seeded (${orderCount} exist)`);
    }

    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(productSeedData);
      console.log(`✅ Seeded ${productSeedData.length} products`);
    } else {
      console.log(`⏩ Products already seeded (${productCount} exist)`);
    }
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  }
}

module.exports = runSeed;
