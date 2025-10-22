# 🎵 Jammynana Rentals - Sound System Rental Platform

> **Affordable. Powerful. Local.**

A complete web-based sound system rental platform for Jammynana Rentals, featuring advanced booking management, payment processing, and customer engagement tools.

![Status](https://img.shields.io/badge/status-complete-success)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

### Customer Features
- 🎯 **Interactive Product Catalog** - Detailed equipment specifications with modal views
- 📅 **Live Availability Calendar** - Real-time booking conflict prevention
- 🔐 **User Authentication** - Secure registration and login system
- 💳 **Multiple Payment Methods** - GCash, PayMaya, Cards, Bank, COD
- 📧 **Email Notifications** - Booking confirmations and reminders
- 👤 **Personal Dashboard** - Booking history and account management
- ⭐ **Reviews & Ratings** - 5-star rating system for feedback
- 💬 **Live Chat Support** - Automated customer service bot
- 🎁 **Promo Codes** - Discount system for special offers
- 📱 **Fully Responsive** - Works on all devices

### Admin Features
- 📊 **Analytics Dashboard** - Revenue, bookings, and user statistics
- ✅ **Booking Management** - Approve, cancel, and track reservations
- 💰 **Payment Verification** - Review and approve payments
- 👥 **User Management** - View registered users and their activity
- 📈 **Revenue Reports** - Monthly and total earnings tracking
- ⭐ **Review Monitoring** - Track customer feedback

## 🚀 Quick Start

1. **Clone or Download**
   ```bash
   git clone <repository-url>
   cd "YMSS CODE FINAL"
   ```

2. **Open in Browser**
   ```bash
   # Simply open index.html in your browser
   # OR use a local server:
   python3 -m http.server 8000
   ```

3. **Access the Site**
   - Customer Site: `index.html`
   - Admin Panel: `admin.html` (password: `admin123`)

## 📋 Product Catalog

| Product | Price/Day | Description |
|---------|-----------|-------------|
| Mini Mic Set | ₱500 | Perfect for small gatherings |
| DJ Booth Package | ₱3,500 | Complete DJ setup |
| High Power Speakers | ₱2,000 | For large venues |
| DJ Controller | ₱2,800 | Professional mixing |

## 🎁 Promo Codes

- `FIRST10` - 10% off first booking
- `WEEKEND20` - 20% off weekend rentals
- `VIP50` - 50% off special promotion

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Storage**: LocalStorage API
- **Styling**: Custom CSS with gradients and animations
- **Responsive**: Mobile-first design with media queries

## 📁 Project Structure

```
YMSS CODE FINAL/
├── index.html              # Home page
├── products.html           # Product catalog
├── reservation.html        # Booking form
├── payment.html           # Payment processing
├── confirmation.html      # Booking confirmation
├── login.html            # User login
├── register.html         # User registration
├── profile.html          # User dashboard
├── about.html            # About Us & Support
├── admin.html            # Admin panel
├── ymss.css              # Stylesheet
├── ymss.js               # JavaScript logic
├── product1-4.jpg        # Product images
├── FEATURES_DOCUMENTATION.md
├── QUICK_START.md
└── README.md
```

## 💻 Usage Examples

### Customer Registration
```javascript
// Navigate to register.html
// Fill form:
- Full Name: "John Doe"
- Email: "john@example.com"
- Phone: "09123456789"
- Username: "johndoe"
- Password: "secure123"
```

### Making a Booking
```javascript
// 1. Login to account
// 2. Browse products → View Details
// 3. Select dates on calendar
// 4. Apply promo code: FIRST10
// 5. Choose payment method
// 6. Complete booking
```

### Admin Access
```javascript
// Navigate to admin.html
// Password: admin123
// View dashboard, manage bookings
```

## 🎨 Color Scheme

- **Primary**: `#f69` (Pink/Hot Pink)
- **Background**: `#111` (Dark Gray)
- **Accent**: `#0f0` (Green for success)
- **Text**: `#fff` (White)

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: < 480px

## 🔒 Security Notes

⚠️ **Important for Production**:
- Admin password is hardcoded (`admin123`) - **CHANGE THIS**
- LocalStorage is client-side - use backend database in production
- Implement proper authentication (JWT, OAuth)
- Use real payment gateways (PayMongo, Stripe)
- Add server-side validation

## 🌐 Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| Mobile | ✅ iOS/Android |

## 📊 Data Structure

### LocalStorage Keys
```javascript
{
  "users": [],           // User accounts
  "reservations": [],    // Bookings
  "payments": [],        // Payment records
  "reviews": [],         // Customer reviews
  "sentEmails": [],      // Email history
  "loggedIn": boolean,   // Session status
  "currentUser": {}      // Active user
}
```

## 🧪 Testing

### Test Accounts
```javascript
// Customer
Username: demo
Password: demo123456

// Admin
Password: admin123
```

### Test Promo Codes
- `FIRST10` → 10% discount
- `WEEKEND20` → 20% discount
- `VIP50` → 50% discount

## 📞 Contact Information

- **Phone**: 09123456789, 09987654321
- **Email**: info@yagitmusic.com
- **Location**: Negros Oriental, Philippines
- **Hours**: Mon-Sat 8AM-8PM, Sun 9AM-6PM

## 🎯 Key Metrics

When fully deployed, track:
- Total bookings
- Conversion rate
- Average booking value
- Customer retention
- Review ratings
- Revenue trends

## 🚀 Deployment

### GitHub Pages
```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Enable GitHub Pages in repo settings
```

### Netlify
```bash
# Drag and drop folder to Netlify
# OR connect GitHub repo
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

## 🔄 Future Enhancements

- [ ] Backend API integration
- [ ] Real payment gateway
- [ ] Email service (SendGrid)
- [ ] SMS notifications
- [ ] Google Calendar sync
- [ ] Photo gallery
- [ ] Equipment tracking
- [ ] Digital contracts
- [ ] Multi-language support
- [ ] Loyalty rewards

## 📝 License

MIT License - Feel free to use for your projects

## 👥 Credits

Developed for **Jammynana Rentals** - Negros Oriental's premier sound system rental service

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 💡 Support

For support and questions:
- Read `QUICK_START.md` for usage guide
- Check `FEATURES_DOCUMENTATION.md` for technical details
- Open an issue on GitHub

---

**Made with ❤️ for Jammynana Rentals**

*Bringing the party since 2019!*
