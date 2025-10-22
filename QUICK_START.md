# 🎵 Jammynana Rentals - Quick Start Guide

## How to Run the Website

### Option 1: Open Directly (Simplest)
1. Navigate to the project folder
2. Double-click `index.html`
3. Your default browser will open the website
4. Start exploring!

### Option 2: Live Server (Recommended for Development)
```bash
# If you have VS Code with Live Server extension
# Right-click on index.html → "Open with Live Server"
```

### Option 3: Python HTTP Server
```bash
# Navigate to project folder in terminal
cd "/home/sommtnx/YMSS CODE FINAL"

# Python 3
python3 -m http.server 8000

# Then open browser to: http://localhost:8000
```

### Option 4: Node.js HTTP Server
```bash
# Install http-server globally (one time only)
npm install -g http-server

# Run from project folder
http-server -p 8000

# Then open browser to: http://localhost:8000
```

## 🚀 Quick Demo Steps

### For Customers:

1. **Browse Products**
   - Open `index.html`
   - Click "Browse Products"
   - Click "View Details" on any product
   - See detailed specifications

2. **Create Account**
   - Click "Login" → "Register here"
   - Fill in registration form
   - Username: `testuser`
   - Password: `test123456`
   - Click "Register"

3. **Make a Booking**
   - Login with your credentials
   - Go to Products → "View Details"
   - Click "Rent This Product"
   - Select dates on calendar
   - Fill booking form
   - Enter promo code: `FIRST10`
   - Choose payment method
   - Confirm booking

4. **View Dashboard**
   - Click "Profile" in navigation
   - See your bookings
   - View payment history
   - Check account details

5. **Leave a Review**
   - Go to Products page
   - Scroll to reviews section
   - Rate with stars
   - Write your review
   - Submit

### For Admins:

1. **Access Admin Panel**
   - Open `admin.html`
   - Enter password: `admin123`
   - View dashboard

2. **Manage Bookings**
   - See all reservations
   - Approve pending bookings
   - Cancel if needed

3. **Verify Payments**
   - Check pending payments
   - Approve verified payments
   - Reject fraudulent ones

4. **View Analytics**
   - See total revenue
   - Check user statistics
   - Monitor reviews

## 🎨 Features to Try

### 1. Product Modals
- Click "View Details" on any product
- See full specifications
- Check availability status

### 2. Calendar System
- Go to reservation page
- Select a product
- Click dates on calendar
- See booked vs available dates

### 3. Promo Codes
Try these codes at checkout:
- `FIRST10` → 10% off
- `WEEKEND20` → 20% off
- `VIP50` → 50% off

### 4. Payment Methods
Available options:
- GCash
- PayMaya
- Credit/Debit Card
- Bank Transfer
- Cash on Delivery

### 5. Live Chat
- Look for chat bubble (bottom-right)
- Click to open
- Type questions like:
  - "What are your prices?"
  - "Do you deliver?"
  - "Payment methods?"
  - "Promo codes?"

### 6. FAQ Section
- Go to "About Us"
- Click FAQ questions to expand
- Learn about policies

### 7. Reviews System
- Go to Products page
- Scroll down to reviews
- Read customer feedback
- Add your own review

### 8. User Dashboard
- Login to your account
- Click "Profile"
- See booking statistics
- View payment history
- Manage bookings

## 📱 Test Responsive Design

1. **Desktop**: Full width browser
2. **Tablet**: Resize to ~768px
3. **Mobile**: Resize to ~480px or use dev tools
4. **Chrome DevTools**: Press F12 → Toggle device toolbar

## 🧪 Test Scenarios

### Scenario 1: New Customer Journey
```
1. Open website
2. Browse products
3. Try to book (will prompt login)
4. Register account
5. Complete booking
6. Make payment
7. View confirmation
8. Check dashboard
```

### Scenario 2: Returning Customer
```
1. Login with existing account
2. Browse available products
3. Check calendar availability
4. Book multiple days
5. Apply promo code
6. Complete payment
7. Leave a review
```

### Scenario 3: Admin Tasks
```
1. Access admin panel
2. Review pending bookings
3. Approve payment
4. Check revenue stats
5. Read customer reviews
```

## 🔧 Troubleshooting

### Issue: "Cannot read property..."
**Solution**: Clear localStorage
```javascript
// Open browser console (F12)
localStorage.clear()
// Refresh page
```

### Issue: Modal won't close
**Solution**: Click outside modal or refresh page

### Issue: Calendar not showing
**Solution**: Select a product first from dropdown

### Issue: Login not working
**Solution**: Make sure you registered first, or clear localStorage and try again

## 📊 Sample Data

### Test User Account
- Username: `demo`
- Password: `demo123456`
- Email: `demo@example.com`

### Admin Access
- Password: `admin123`

### Promo Codes
- `FIRST10` - First booking discount
- `WEEKEND20` - Weekend discount
- `VIP50` - VIP discount

## 🎯 Key Features to Demonstrate

1. ✅ **Product Details Modal** - Click "View Details"
2. ✅ **Live Calendar** - See availability
3. ✅ **User Authentication** - Register/Login
4. ✅ **Payment Options** - 5 methods
5. ✅ **Booking Confirmation** - Professional page
6. ✅ **User Dashboard** - Complete profile
7. ✅ **Admin Panel** - Management tools
8. ✅ **Reviews & Ratings** - 5-star system
9. ✅ **FAQ & Chat** - Customer support
10. ✅ **Responsive Design** - Mobile-ready
11. ✅ **Promo Codes** - Discount system

## 📁 Important Files

- `index.html` - Home page (START HERE)
- `products.html` - Product catalog
- `profile.html` - User dashboard
- `admin.html` - Admin panel
- `ymss.css` - All styles
- `ymss.js` - All functionality

## 💡 Pro Tips

1. **Use Chrome/Edge** for best experience
2. **Open DevTools** (F12) to see console logs
3. **Test mobile view** with device toolbar
4. **Clear localStorage** if you need a fresh start
5. **Use promo codes** to see discount calculation
6. **Try admin panel** to see backend view
7. **Submit reviews** to see rating calculation
8. **Book multiple dates** to test calendar

## 🚦 System Requirements

- ✅ Modern web browser (Chrome, Firefox, Edge, Safari)
- ✅ JavaScript enabled
- ✅ LocalStorage enabled
- ❌ No internet required (after first load)
- ❌ No server needed
- ❌ No database needed

## 📞 Support

For issues or questions about the code:
- Check FEATURES_DOCUMENTATION.md
- Review code comments
- Test in different browsers
- Clear localStorage and try again

---

**Ready to go! Open `index.html` to start! 🎉**
