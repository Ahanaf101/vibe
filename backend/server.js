const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const products = [
  {
    id: 1,
    name: "Truffle Ribeye Steak",
    description: "Premium cut with truffle butter, wild mushrooms, and a red wine reduction.",
    price: 65,
    category: "Mains",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Saffron Seafood Risotto",
    description: "Creamy Arborio rice with wild shrimp, sea scallops, and saffron infusion.",
    price: 42,
    category: "Mains",
    image: "https://images.unsplash.com/photo-1547592180-85f17399055e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Burrata & Heirloom Salad",
    description: "Fresh burrata, heirloom tomatoes, basil pesto, and aged balsamic glaze.",
    price: 18,
    category: "Starters",
    image: "https://images.unsplash.com/photo-1529312266912-b33cfce2eefd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Wagyu Truffle Burger",
    description: "Caramelized onions, aged sharp cheddar, truffle aioli, served with fries.",
    price: 32,
    category: "Mains",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Lobster Ravioli",
    description: "Handmade pasta stuffed with lobster in a velvety tomato cream sauce.",
    price: 38,
    category: "Mains",
    image: "https://plus.unsplash.com/premium_photo-1677000666723-500b1d3d8db4?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Decadent Lava Cake",
    description: "Warm molten chocolate center running over with vanilla bean ice cream.",
    price: 14,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1624353365286-cb18d6ee4ffb?q=80&w=800&auto=format&fit=crop"
  }
];

// GET Products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// POST Orders (Checkout)
app.post('/api/orders', (req, res) => {
  const { items, total, paymentMethod, paymentDetails } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'No items in order' });
  }
  
  // Basic validation for Mobile Banking (bKash/Nagad)
  if (paymentMethod === 'bkash' || paymentMethod === 'nagad') {
    if (!paymentDetails || !paymentDetails.phone || !paymentDetails.trxId) {
      return res.status(400).json({ error: `Missing ${paymentMethod} payment details` });
    }
    console.log(`[PAYMENT] Received ${paymentMethod} payment of $${total} from ${paymentDetails.phone} (TrxID: ${paymentDetails.trxId})`);
  } else {
    console.log(`[ORDER] Processing Cash on Delivery order of $${total}`);
  }

  setTimeout(() => {
    res.status(201).json({ 
      success: true, 
      message: 'Order created successfully!',
      orderId: 'ORD-' + Math.floor(Math.random() * 10000),
      paymentMethod,
      total
    });
  }, 1500);
});

// POST Contact Form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  setTimeout(() => {
    res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received.'
    });
  }, 800);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
