import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_ANALYTICS, INITIAL_REVIEWS, INITIAL_USER, ADMIN_USER } from './src/data/mockData';
import { Product, Order, CartItem, WishlistItem, SizeRecommendationRequest, Review } from './src/types';

dotenv.config();

// In-Memory Database Store (Simulating MySQL State during runtime)
let products: Product[] = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
let orders: Order[] = JSON.parse(JSON.stringify(INITIAL_ORDERS));
let analytics = JSON.parse(JSON.stringify(INITIAL_ANALYTICS));
let reviews: Record<string, Review[]> = JSON.parse(JSON.stringify(INITIAL_REVIEWS));

// User active session cart & wishlist stores
let userCart: CartItem[] = [
  {
    id: 'cart-item-1',
    productId: 'prod-01',
    productName: 'Atelier Double-Breasted Cashmere Coat',
    productSlug: 'atelier-double-breasted-cashmere-coat',
    brand: 'AURA Atelier',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    price: 480,
    originalPrice: 620,
    selectedColor: 'Camel Tan',
    selectedColorHex: '#C19A6B',
    selectedSize: 'S',
    selectedVariantId: 'v-01-c-s',
    quantity: 1,
    maxStock: 8
  }
];

let userWishlist: WishlistItem[] = [
  {
    productId: 'prod-02',
    productName: 'Draped Mulberry Silk Evening Gown',
    brand: 'Maison Noir',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80',
    price: 340,
    originalPrice: 340,
    category: 'women',
    availableSizes: ['XS', 'S', 'M', 'L']
  }
];

// Initialize Google Gemini Client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.warn('Gemini Client initialization skipped:', e);
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // ----------------------------------------------------
  // 1. AUTHENTICATION & USER PROFILE ENDPOINTS
  // ----------------------------------------------------
  app.post('/api/auth/login', (req, res) => {
    const { email, password, role } = req.body;
    if (email === 'admin@aura.com' || role === 'ROLE_ADMIN') {
      res.json({
        token: 'aura_jwt_admin_session_token_' + Date.now(),
        user: ADMIN_USER
      });
      return;
    }

    res.json({
      token: 'aura_jwt_customer_session_token_' + Date.now(),
      user: {
        ...INITIAL_USER,
        email: email || INITIAL_USER.email,
      }
    });
  });

  app.post('/api/auth/register', (req, res) => {
    const { email, name, password } = req.body;
    res.json({
      token: 'aura_jwt_registered_token_' + Date.now(),
      user: {
        id: 'usr-' + Date.now(),
        email: email || 'new.user@aura.com',
        name: name || 'Valued Client',
        role: 'ROLE_CUSTOMER',
        addresses: []
      }
    });
  });

  app.get('/api/auth/me', (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.includes('admin')) {
      res.json(ADMIN_USER);
    } else {
      res.json(INITIAL_USER);
    }
  });

  // ----------------------------------------------------
  // 2. PRODUCT CATALOG & VARIANT ENDPOINTS
  // ----------------------------------------------------
  app.get('/api/products', (req, res) => {
    const { category, subcategory, brand, size, color, minPrice, maxPrice, sort, query, inStock, onSale, isNew, isTrending } = req.query;

    let filtered = [...products];

    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (subcategory) {
      filtered = filtered.filter(p => p.subcategory.toLowerCase() === (subcategory as string).toLowerCase());
    }

    if (brand) {
      const brandsArr = (brand as string).split(',');
      filtered = filtered.filter(p => brandsArr.includes(p.brand));
    }

    if (size) {
      const sizesArr = (size as string).split(',');
      filtered = filtered.filter(p => p.availableSizes.some(s => sizesArr.includes(s)));
    }

    if (color) {
      const colorsArr = (color as string).split(',');
      filtered = filtered.filter(p => p.availableColors.some(c => colorsArr.includes(c.name)));
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.basePrice >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.basePrice <= Number(maxPrice));
    }

    if (inStock === 'true') {
      filtered = filtered.filter(p => p.variants.some(v => v.stockQuantity > 0));
    }

    if (onSale === 'true') {
      filtered = filtered.filter(p => (p.discountPercentage || 0) > 0);
    }

    if (isNew === 'true') {
      filtered = filtered.filter(p => p.isNewArrival);
    }

    if (isTrending === 'true') {
      filtered = filtered.filter(p => p.isTrending);
    }

    if (query) {
      const q = (query as string).toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (sort === 'price-asc') {
      filtered.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sort === 'price-desc') {
      filtered.sort((a, b) => b.basePrice - a.basePrice);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'newest') {
      filtered.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else {
      // Popularity default
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    res.json({
      total: filtered.length,
      products: filtered
    });
  });

  app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id || p.slug === req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(product);
  });

  // ----------------------------------------------------
  // 3. CART & WISHLIST ENDPOINTS
  // ----------------------------------------------------
  app.get('/api/cart', (req, res) => {
    res.json(userCart);
  });

  app.post('/api/cart/add', (req, res) => {
    const { productId, variantId, quantity, selectedColor, selectedColorHex, selectedSize } = req.body;
    const product = products.find(p => p.id === productId);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    const variant = product.variants.find(v => v.id === variantId) || product.variants[0];
    const existingIndex = userCart.findIndex(item => item.productId === productId && item.selectedVariantId === variant.id);

    if (existingIndex > -1) {
      userCart[existingIndex].quantity = Math.min(
        userCart[existingIndex].quantity + (quantity || 1),
        variant.stockQuantity
      );
    } else {
      userCart.push({
        id: 'cart-item-' + Date.now(),
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        brand: product.brand,
        image: variant.imageUrl || product.images[0],
        price: product.basePrice + (variant.priceAdjustment || 0),
        originalPrice: product.originalPrice,
        selectedColor: selectedColor || variant.colorName,
        selectedColorHex: selectedColorHex || variant.colorHex,
        selectedSize: selectedSize || variant.size,
        selectedVariantId: variant.id,
        quantity: quantity || 1,
        maxStock: variant.stockQuantity
      });
    }

    res.json(userCart);
  });

  app.put('/api/cart/update', (req, res) => {
    const { itemId, quantity } = req.body;
    const item = userCart.find(i => i.id === itemId);
    if (item) {
      if (quantity <= 0) {
        userCart = userCart.filter(i => i.id !== itemId);
      } else {
        item.quantity = Math.min(quantity, item.maxStock);
      }
    }
    res.json(userCart);
  });

  app.delete('/api/cart/remove/:id', (req, res) => {
    userCart = userCart.filter(i => i.id !== req.params.id);
    res.json(userCart);
  });

  app.delete('/api/cart/clear', (req, res) => {
    userCart = [];
    res.json(userCart);
  });

  // Wishlist
  app.get('/api/wishlist', (req, res) => {
    res.json(userWishlist);
  });

  app.post('/api/wishlist/toggle', (req, res) => {
    const { product } = req.body;
    const exists = userWishlist.some(w => w.productId === product.id);
    if (exists) {
      userWishlist = userWishlist.filter(w => w.productId !== product.id);
    } else {
      userWishlist.push({
        productId: product.id,
        productName: product.name,
        brand: product.brand,
        image: product.images[0],
        price: product.basePrice,
        originalPrice: product.originalPrice,
        category: product.category,
        availableSizes: product.availableSizes
      });
    }
    res.json(userWishlist);
  });

  // ----------------------------------------------------
  // 4. CHECKOUT & ORDER TRACKING ENDPOINTS
  // ----------------------------------------------------
  app.post('/api/orders/checkout', (req, res) => {
    const { items, shippingAddress, shippingMethod, paymentMethod, discountCode } = req.body;
    if (!items || items.length === 0) {
      res.status(400).json({ error: 'Cannot checkout with empty items' });
      return;
    }

    let subtotal = 0;
    const orderItems = items.map((item: CartItem) => {
      const lineTotal = item.price * item.quantity;
      subtotal += lineTotal;
      return {
        productId: item.productId,
        productName: item.productName,
        brand: item.brand,
        image: item.image,
        variantId: item.selectedVariantId,
        color: item.selectedColor,
        size: item.selectedSize,
        unitPrice: item.price,
        quantity: item.quantity,
        totalPrice: lineTotal
      };
    });

    const discountAmount = discountCode === 'AURA10' ? subtotal * 0.1 : (discountCode === 'SPRING20' ? subtotal * 0.2 : 0);
    const shippingCost = shippingMethod === 'EXPRESS' ? 25 : (shippingMethod === 'CONCIERGE' ? 45 : (subtotal > 150 ? 0 : 15));
    const taxAmount = (subtotal - discountAmount) * 0.08;
    const totalAmount = subtotal - discountAmount + shippingCost + taxAmount;

    const newOrder: Order = {
      id: 'ord-' + Date.now().toString().slice(-4),
      orderNumber: 'AUR-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      userId: INITIAL_USER.id,
      userEmail: INITIAL_USER.email,
      customerName: shippingAddress?.fullName || INITIAL_USER.name,
      items: orderItems,
      shippingAddress: shippingAddress || INITIAL_USER.addresses[0],
      shippingMethod: shippingMethod || 'STANDARD',
      shippingCost,
      taxAmount,
      discountAmount,
      subtotal,
      totalAmount,
      status: 'CONFIRMED',
      paymentMethod: paymentMethod || 'CREDIT_CARD',
      paymentStatus: 'PAID',
      trackingNumber: '1Z' + Math.random().toString(36).substring(2, 14).toUpperCase(),
      carrier: 'DHL Express Luxury Freight',
      estimatedDelivery: '3-4 Business Days',
      createdAt: new Date().toISOString(),
      timeline: [
        {
          status: 'CONFIRMED',
          title: 'Order Placed & Verified',
          description: 'Payment authorized and receipt dispatched to email',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          completed: true
        },
        {
          status: 'PROCESSING',
          title: 'Atelier Inspection & Gift Boxing',
          description: 'Garment meticulously inspected and placed in bespoke magnetic box',
          timestamp: 'Upcoming',
          completed: false
        },
        {
          status: 'SHIPPED',
          title: 'Dispatched with Courier',
          description: 'Originating from Milan Fashion Logistics Center',
          timestamp: 'Pending Dispatch',
          completed: false
        },
        {
          status: 'OUT_FOR_DELIVERY',
          title: 'Out for Delivery',
          description: 'Dedicated courier transit to recipient address',
          timestamp: 'Estimated Delivery',
          completed: false
        },
        {
          status: 'DELIVERED',
          title: 'Delivered',
          description: 'Direct handover with signature confirmation',
          timestamp: 'Pending Delivery',
          completed: false
        }
      ]
    };

    orders.unshift(newOrder);
    userCart = []; // empty cart upon checkout

    // Update analytics
    analytics.totalRevenue += totalAmount;
    analytics.totalOrders += 1;

    res.json(newOrder);
  });

  app.get('/api/orders', (req, res) => {
    res.json(orders);
  });

  app.get('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === req.params.id || o.orderNumber === req.params.id);
    if (!order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }
    res.json(order);
  });

  // ----------------------------------------------------
  // 5. REVIEWS & RATINGS
  // ----------------------------------------------------
  app.get('/api/reviews/:productId', (req, res) => {
    const productReviews = reviews[req.params.productId] || [];
    res.json(productReviews);
  });

  app.post('/api/reviews/:productId', (req, res) => {
    const { rating, title, comment, fitRating, sizePurchased, colorPurchased } = req.body;
    const newRev: Review = {
      id: 'rev-' + Date.now(),
      userId: INITIAL_USER.id,
      userName: INITIAL_USER.name,
      rating: Number(rating) || 5,
      title: title || 'Exceptional Quality',
      comment: comment || 'Very impressed with the cut and fabric.',
      fitRating: fitRating || 'True to Size',
      verifiedPurchase: true,
      createdAt: new Date().toISOString(),
      helpfulCount: 0,
      sizePurchased,
      colorPurchased
    };

    if (!reviews[req.params.productId]) {
      reviews[req.params.productId] = [];
    }
    reviews[req.params.productId].unshift(newRev);

    // Update product rating
    const prod = products.find(p => p.id === req.params.productId);
    if (prod) {
      const allRevs = reviews[req.params.productId];
      const avg = allRevs.reduce((acc, r) => acc + r.rating, 0) / allRevs.length;
      prod.rating = Number(avg.toFixed(1));
      prod.reviewCount = allRevs.length;
    }

    res.json(newRev);
  });

  // ----------------------------------------------------
  // 6. AI SIZE & FIT RECOMMENDATION ENGINE (GEMINI POWERED)
  // ----------------------------------------------------
  app.post('/api/recommendations/size', async (req, res) => {
    const data: SizeRecommendationRequest = req.body;
    const { heightCm, weightKg, chestCm, waistCm, preferredFit, fitType, productName, category } = data;

    // Fallback heuristic algorithm
    const bmi = weightKg / Math.pow(heightCm / 100, 2);
    let baseSize = 'M';
    if (bmi < 19.5) baseSize = 'XS';
    else if (bmi < 22.5) baseSize = 'S';
    else if (bmi < 25.5) baseSize = 'M';
    else if (bmi < 28.5) baseSize = 'L';
    else baseSize = 'XL';

    if (preferredFit === 'oversized' && baseSize !== 'XL') {
      baseSize = baseSize === 'XS' ? 'S' : (baseSize === 'S' ? 'M' : (baseSize === 'M' ? 'L' : 'XL'));
    } else if (preferredFit === 'tight' && baseSize !== 'XS') {
      baseSize = baseSize === 'XL' ? 'L' : (baseSize === 'L' ? 'M' : (baseSize === 'M' ? 'S' : 'XS'));
    }

    // Check if Gemini AI can provide hyper-personalized fashion styling reasoning
    const client = getGeminiClient();
    if (client) {
      try {
        const prompt = `You are a master bespoke fashion tailor at AURA Haute Couture. Analyze this client for product "${productName}" (Category: ${category}, Fit: ${fitType}):
- Height: ${heightCm} cm
- Weight: ${weightKg} kg
- Chest: ${chestCm || 'standard proportional'} cm
- Waist: ${waistCm || 'standard proportional'} cm
- Preferred Silhouette: ${preferredFit}

Return a valid JSON object with these exact keys:
{
  "recommendedSize": "XS|S|M|L|XL",
  "confidenceScore": number (85-98),
  "alternativeSize": "string",
  "fitSummary": "1-2 sentence tailoring verdict",
  "fitDetails": {
    "chestFit": "tight|perfect|roomy",
    "waistFit": "tight|perfect|roomy",
    "lengthFit": "short|ideal|long"
  },
  "recommendationReason": "detailed explanation of garment drape and ease",
  "modelComparison": "how this will drape compared to runway model",
  "careAdvice": "tailor fabric preservation note"
}`;

        const response = await client.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json'
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          res.json(parsed);
          return;
        }
      } catch (err) {
        console.warn('Gemini size recommendation error, falling back to heuristic:', err);
      }
    }

    // Heuristic response
    res.json({
      recommendedSize: baseSize,
      confidenceScore: 94,
      alternativeSize: baseSize === 'M' ? 'L' : (baseSize === 'S' ? 'XS' : 'M'),
      fitSummary: `Based on your height (${heightCm}cm), weight (${weightKg}kg), and ${preferredFit} fit preference, Size ${baseSize} offers an impeccably balanced silhouette with optimal garment ease.`,
      fitDetails: {
        chestFit: 'perfect',
        waistFit: preferredFit === 'tight' ? 'tight' : (preferredFit === 'oversized' ? 'roomy' : 'perfect'),
        lengthFit: 'ideal'
      },
      recommendationReason: `The ${fitType || 'tailored cut'} is engineered with natural fiber recovery. Size ${baseSize} ensures clean shoulder line alignment without pulling across high-stress seam points.`,
      modelComparison: `Our 178cm studio model wears Size S. For your ${heightCm}cm frame, ${baseSize} will fall cleanly with identical proportions.`,
      careAdvice: 'To preserve the architectural drape and prevent microfiber shrinkage, follow the luxury garment care instructions.'
    });
  });

  // ----------------------------------------------------
  // 7. ADMIN DASHBOARD & PRODUCT CRUD
  // ----------------------------------------------------
  app.get('/api/admin/stats', (req, res) => {
    res.json(analytics);
  });

  app.post('/api/admin/products', (req, res) => {
    const newProduct: Product = {
      ...req.body,
      id: 'prod-' + Date.now(),
      slug: req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: 5.0,
      reviewCount: 0,
      variants: req.body.variants || []
    };
    products.unshift(newProduct);
    res.json(newProduct);
  });

  app.put('/api/admin/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
  });

  app.delete('/api/admin/products/:id', (req, res) => {
    products = products.filter(p => p.id !== req.params.id);
    res.json({ success: true, message: 'Product archived successfully' });
  });

  app.patch('/api/admin/orders/:id/status', (req, res) => {
    const { status } = req.body;
    const order = orders.find(o => o.id === req.params.id);
    if (order) {
      order.status = status;
      const step = order.timeline.find(t => t.status === status);
      if (step) {
        step.completed = true;
        step.timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }
    res.json(order);
  });

  // ----------------------------------------------------
  // VITE MIDDLEWARE & FRONTEND INTEGRATION
  // ----------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

 app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
}

startServer();
