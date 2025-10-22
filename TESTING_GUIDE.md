# 🧪 Testing Guide - Jammynana Rentals Platform

Complete testing scenarios to verify all features work correctly.

---

## 🎯 PRE-TESTING SETUP

### Clear Browser Data (Optional - for fresh start)
```javascript
// Open browser console (F12)
localStorage.clear();
location.reload();
```

### Recommended Browser
- Chrome or Edge (latest version)
- Enable JavaScript
- Allow localStorage

---

## ✅ TEST SCENARIOS

### 1. Homepage Test
**File**: `index.html`

**Steps**:
1. ✓ Open index.html
2. ✓ Verify header displays "Jammynana Rentals"
3. ✓ Check navigation links visible
4. ✓ Hero section shows properly
5. ✓ "Browse Products" button works
6. ✓ Footer displays copyright

**Expected Result**: Clean homepage with working navigation

---

### 2. Product Catalog Test
**File**: `products.html`

**Steps**:
1. ✓ Navigate to Products page
2. ✓ See 4 product cards
3. ✓ Each card shows image, name, price
4. ✓ Click "View Details" on Mini Mic Set
5. ✓ Modal opens with details
6. ✓ See specifications and features
7. ✓ Click outside modal or X to close
8. ✓ Repeat for other products

**Expected Result**: All modals open/close smoothly

---

### 3. User Registration Test
**File**: `register.html`

**Test Case 1: Successful Registration**
```
Full Name: John Doe
Email: john@test.com
Phone: 09123456789
Username: johndoe
Password: test123456
Confirm Password: test123456
```

**Steps**:
1. ✓ Click Login → Register here
2. ✓ Fill all fields
3. ✓ Click Register
4. ✓ See "Registration successful" alert
5. ✓ Redirected to login page

**Test Case 2: Password Mismatch**
```
Password: test123456
Confirm Password: different123
```
**Expected**: Error message "Passwords do not match"

**Test Case 3: Duplicate Username**
```
Try to register with same username again
```
**Expected**: Error "Username already exists"

---

### 4. User Login Test
**File**: `login.html`

**Test Case 1: Valid Login**
```
Username: johndoe
Password: test123456
```

**Steps**:
1. ✓ Enter credentials
2. ✓ Click Login
3. ✓ See success message
4. ✓ Redirected to homepage
5. ✓ Verify "Profile" link appears
6. ✓ Verify "Logout" button appears
7. ✓ "Login" button hidden

**Test Case 2: Invalid Login**
```
Username: wronguser
Password: wrongpass
```
**Expected**: Error "Invalid username or password"

---

### 5. Booking Calendar Test
**File**: `reservation.html`

**Steps**:
1. ✓ Login first
2. ✓ Go to Products → View Details → Rent
3. ✓ Or go directly to reservation.html
4. ✓ Select product from dropdown
5. ✓ Calendar appears
6. ✓ Past dates are gray (disabled)
7. ✓ Available dates are green
8. ✓ Click on available date
9. ✓ Date turns pink (selected)
10. ✓ Click again to deselect
11. ✓ Select multiple dates
12. ✓ Form updates with selection

**Expected Result**: Interactive calendar with visual feedback

---

### 6. Complete Booking Test
**File**: `reservation.html` → `payment.html` → `confirmation.html`

**Full Booking Flow**:

**Step 1: Fill Reservation Form**
```
Full Name: Jane Smith
Email: jane@test.com
Phone: 09987654321
Rental Date: [Select future date]
Number of Days: 3
Product: DJ Booth Package
Promo Code: FIRST10
```

**Steps**:
1. ✓ Fill all fields
2. ✓ See price calculation
3. ✓ See discount applied (10%)
4. ✓ Click "Proceed to Payment"

**Step 2: Payment Selection**
```
Choose: GCash
```

**Steps**:
1. ✓ See booking summary
2. ✓ Verify all details correct
3. ✓ Select payment method
4. ✓ See payment instructions
5. ✓ Upload payment proof (optional)
6. ✓ Click "Confirm Payment"

**Step 3: Confirmation**
1. ✓ See green checkmark
2. ✓ "Booking Confirmed!" message
3. ✓ Full booking details displayed
4. ✓ Booking ID generated
5. ✓ Action buttons work

**Expected Result**: Complete booking flow without errors

---

### 7. Promo Code Test
**File**: `reservation.html`

**Test All Codes**:

```
Test 1:
Code: FIRST10
Original: ₱3,500 × 3 = ₱10,500
Discount: -₱1,050 (10%)
Total: ₱9,450

Test 2:
Code: WEEKEND20
Original: ₱2,000 × 2 = ₱4,000
Discount: -₱800 (20%)
Total: ₱3,200

Test 3:
Code: VIP50
Original: ₱500 × 5 = ₱2,500
Discount: -₱1,250 (50%)
Total: ₱1,250

Test 4:
Code: INVALID
Expected: No discount applied
```

**Steps**:
1. ✓ Enter promo code
2. ✓ See discount calculated
3. ✓ Verify total is correct
4. ✓ Invalid codes show no discount

---

### 8. User Dashboard Test
**File**: `profile.html`

**Steps**:
1. ✓ Login and go to Profile
2. ✓ See welcome message with name
3. ✓ Statistics display:
   - Total Bookings count
   - Active Bookings count
   - Total Spent amount
4. ✓ Click "My Bookings" tab
5. ✓ See booking cards
6. ✓ Each shows: ID, product, date, status
7. ✓ Click "Payment History" tab
8. ✓ See payment records
9. ✓ Click "Account Settings" tab
10. ✓ See user information
11. ✓ Try "Cancel Booking" button
12. ✓ Confirm cancellation works

**Expected Result**: Dashboard shows all user data

---

### 9. Reviews & Ratings Test
**File**: `products.html`

**Steps**:
1. ✓ Go to Products page
2. ✓ Scroll to Reviews section
3. ✓ See average rating (if reviews exist)
4. ✓ See review count
5. ✓ Fill review form:
   ```
   Rating: 5 stars (click 5th star)
   Name: Happy Customer
   Review: Great service and equipment!
   ```
6. ✓ Click Submit Review
7. ✓ See success message
8. ✓ Review appears in list
9. ✓ Average rating updates
10. ✓ Submit another review
11. ✓ Verify average recalculates

**Expected Result**: Rating system works correctly

---

### 10. FAQ & Chat Test
**File**: `about.html`

**FAQ Test**:
1. ✓ Go to About Us page
2. ✓ Scroll to FAQ section
3. ✓ Click first question
4. ✓ Answer expands smoothly
5. ✓ Arrow icon rotates
6. ✓ Click another question
7. ✓ Previous closes, new opens
8. ✓ Test all 6 questions

**Chat Test**:
1. ✓ Look for chat bubble (bottom-right)
2. ✓ Click to open chat
3. ✓ See welcome message
4. ✓ Type: "What are your prices?"
5. ✓ Bot responds about pricing
6. ✓ Try other queries:
   - "payment methods"
   - "delivery"
   - "promo codes"
   - "cancel booking"
7. ✓ Verify bot gives relevant responses
8. ✓ Close chat widget

**Expected Result**: FAQ and chat work smoothly

---

### 11. Admin Panel Test
**File**: `admin.html`

**Steps**:
1. ✓ Open admin.html directly
2. ✓ Enter password: `admin123`
3. ✓ See admin dashboard
4. ✓ Verify statistics:
   - Total Bookings
   - Pending Bookings
   - Total Revenue
   - Registered Users
5. ✓ Check Recent Bookings table
6. ✓ Try "Approve" button
7. ✓ Booking status changes
8. ✓ Check Pending Payments table
9. ✓ Approve a payment
10. ✓ Check Users table
11. ✓ See user details
12. ✓ Check Revenue Analytics
13. ✓ View Recent Reviews
14. ✓ Click Logout

**Expected Result**: Admin can manage everything

---

### 12. Responsive Design Test

**Desktop (> 768px)**:
1. ✓ Full-width layout
2. ✓ Horizontal navigation
3. ✓ Multi-column grids
4. ✓ Large product cards
5. ✓ Side-by-side elements

**Tablet (481px - 768px)**:
1. ✓ Press F12 → Toggle device toolbar
2. ✓ Select iPad or custom 768px
3. ✓ Verify layout adjusts
4. ✓ Navigation still readable
5. ✓ Cards stack properly
6. ✓ Forms remain usable

**Mobile (< 480px)**:
1. ✓ Select iPhone or custom 375px
2. ✓ Single column layout
3. ✓ Stacked navigation
4. ✓ Readable text sizes
5. ✓ Touch-friendly buttons
6. ✓ Calendar still usable
7. ✓ Forms fit screen
8. ✓ Chat widget responsive

**Expected Result**: Works on all screen sizes

---

### 13. Payment Methods Test
**File**: `payment.html`

**Test Each Method**:

**GCash**:
1. ✓ Select GCash radio
2. ✓ See account number
3. ✓ File upload appears
4. ✓ Can select image

**PayMaya**:
1. ✓ Select PayMaya
2. ✓ Different account shown
3. ✓ File upload available

**Card**:
1. ✓ Select Card
2. ✓ Input fields appear:
   - Card Number
   - Cardholder Name
   - MM/YY
   - CVV

**Bank Transfer**:
1. ✓ Select Bank
2. ✓ Bank details shown
3. ✓ File upload for deposit slip

**COD**:
1. ✓ Select Cash on Delivery
2. ✓ Note about down payment
3. ✓ No file upload needed

**Expected Result**: Each method shows correct info

---

### 14. Email Simulation Test

**Steps**:
1. ✓ Complete a booking
2. ✓ Open browser console (F12)
3. ✓ Type: `localStorage.getItem('sentEmails')`
4. ✓ See email records
5. ✓ Verify confirmation email
6. ✓ Verify reminder email
7. ✓ Check email details:
   - To address
   - Subject
   - Body content
   - Sent date

**Expected Result**: Emails logged in localStorage

---

### 15. Data Persistence Test

**Test LocalStorage**:

```javascript
// Open console (F12)

// Check users
console.log(JSON.parse(localStorage.getItem('users')));

// Check reservations
console.log(JSON.parse(localStorage.getItem('reservations')));

// Check payments
console.log(JSON.parse(localStorage.getItem('payments')));

// Check reviews
console.log(JSON.parse(localStorage.getItem('reviews')));
```

**Steps**:
1. ✓ Make bookings
2. ✓ Close browser
3. ✓ Reopen site
4. ✓ Data still there
5. ✓ Profile shows history
6. ✓ Admin sees records

**Expected Result**: All data persists

---

## 🐛 KNOWN ISSUES & WORKAROUNDS

### Issue 1: Modal Won't Close
**Workaround**: Refresh page or click outside modal

### Issue 2: Calendar Dates Wrong
**Workaround**: Re-select product from dropdown

### Issue 3: Login Button Stuck
**Workaround**: Clear localStorage and reload

### Issue 4: Promo Code Not Applying
**Workaround**: Type code exactly (case-sensitive)

---

## 📊 TESTING CHECKLIST

Print this and check off as you test:

### Pages
- [ ] index.html - Home page loads
- [ ] products.html - Products display
- [ ] reservation.html - Booking form works
- [ ] payment.html - Payment methods show
- [ ] confirmation.html - Confirmation displays
- [ ] login.html - Login works
- [ ] register.html - Registration works
- [ ] profile.html - Dashboard shows data
- [ ] about.html - FAQ and chat work
- [ ] admin.html - Admin panel accessible

### Features
- [ ] Product modals open/close
- [ ] Calendar shows availability
- [ ] User registration validates
- [ ] Login authenticates
- [ ] Bookings save to localStorage
- [ ] Payments process correctly
- [ ] Promo codes calculate
- [ ] Reviews submit and display
- [ ] Chat responds to queries
- [ ] Admin can approve/reject
- [ ] Responsive on mobile
- [ ] Email simulation logs

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (if available)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

---

## 🎯 PERFORMANCE TESTING

### Page Load Times
- [ ] index.html: < 1 second
- [ ] products.html: < 2 seconds
- [ ] All pages: < 3 seconds

### Interactions
- [ ] Modal opens: < 0.5 seconds
- [ ] Calendar renders: < 1 second
- [ ] Form submits: < 0.5 seconds
- [ ] Tab switches: Instant

---

## ✅ FINAL VERIFICATION

Run through this quick checklist:

1. [ ] Can register new user
2. [ ] Can login successfully
3. [ ] Can view product details
4. [ ] Can see calendar availability
5. [ ] Can make a booking
6. [ ] Can apply promo code
7. [ ] Can complete payment
8. [ ] Can see confirmation
9. [ ] Can view dashboard
10. [ ] Can leave review
11. [ ] Can use chat
12. [ ] Can access admin (with password)
13. [ ] Works on mobile
14. [ ] Data persists after refresh

**If all checked ✓, system is working perfectly!**

---

## 📝 TEST REPORTING

If you find issues, note:
- **Browser**: Chrome 118
- **Device**: Desktop/Mobile
- **Issue**: Description
- **Steps**: How to reproduce
- **Expected**: What should happen
- **Actual**: What actually happened

---

## 🎉 TESTING COMPLETE!

Once all tests pass, the system is ready for:
- ✅ Production use
- ✅ Client demonstration
- ✅ Public deployment
- ✅ Real bookings

**Happy Testing! 🧪✨**
