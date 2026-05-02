# 🚗 Appa Auto - Travel Booking Website

Welcome to **Appa Auto**, your trusted travel partner in Virudhunagar!

## 📋 Website Details

**Travel Company:** Appa Auto  
**Owner:** Muthuveeran K  
**Location:** Virudhunagar  
**Service:** Travel Booking & Transport  

### Available Vehicles
- **3 × Four-Wheel Auto** (4-5 passengers each)
- **1 × Sumo** (8-10 passengers)

---

## 🚀 How to Use This Website

### 1. **Opening the Website**
   - Open `index.html` in any web browser
   - The website is fully responsive and works on mobile, tablet, and desktop

### 2. **Website Features**

#### Navigation Menu
- **Home** - Quick overview and booking button
- **Vehicles** - View all available vehicles
- **Booking** - Book your travel
- **Contact** - Get in touch

#### Key Sections

**🏠 Home Section**
- Company welcome message
- Owner information
- Quick booking button

**ℹ️ About Section**
- Company highlights
- Service information
- Why choose Appa Auto

**🚙 Vehicles Section**
- All 4 vehicles displayed with photos
- Vehicle capacity information
- Features (AC, maintenance, etc.)
- Photos can be uploaded and will display automatically

**📅 Booking Section**
- Simple booking form
- Fields include:
  - Your name
  - Phone number
  - Starting location (From)
  - Destination (To)
  - Travel date
  - Vehicle selection
  - Number of passengers
  - Preferred time
  - Special requests
- Form validation (10-digit phone, date validation, passenger limits)
- Booking confirmation with details
- Stored locally in browser

**📍 Location Section**
- Company location details
- Google Map embedded
- Service area information

**📞 Contact Section**
- Phone number field
- Email field
- Physical location
- Service availability (24/7)

**Footer**
- Copyright information
- Website tagline

---

## 📸 Adding Vehicle Images

### Option 1: Direct File Upload
1. Create an `images` folder in the same directory as `index.html`
2. Add your vehicle images:
   - `auto1.jpg` - First 4-wheel auto
   - `auto2.jpg` - Second 4-wheel auto
   - `auto3.jpg` - Third 4-wheel auto
   - `sumo.jpg` - Sumo vehicle

3. The website will automatically display these images

### Option 2: Via Browser (No Coding Required)
1. Open the website in browser
2. The images have placeholder areas
3. When you upload images through the form, they are saved and will appear on your vehicle cards

### Folder Structure
```
Appa auto/
├── index.html
├── styles.css
├── script.js
├── images/
│   ├── auto1.jpg
│   ├── auto2.jpg
│   ├── auto3.jpg
│   └── sumo.jpg
└── README.md
```

---

## 🎨 Customization Guide

### Update Contact Information
Edit `index.html` and find the Contact Section:
```html
<p>Phone: <strong>+91-XXXXXXXXXX</strong></p>
<p>Email: <strong>info@appaauto.com</strong></p>
```
Replace with actual phone number and email.

### Change Colors
Edit `styles.css`:
- Primary color: `#667eea` (purple)
- Accent color: `#f39c12` (orange)
- Background: `#2c3e50` (dark blue)
- White: `#ffffff`

### Update Company Information
In `index.html`, update:
- Owner name: "Muthuveeran K"
- Location: "Virudhunagar"
- Service description

---

## 📝 Booking System

### How Bookings Work
1. Customer fills out the booking form
2. Form validates:
   - 10-digit phone number
   - Future date (not past dates)
   - Passenger limit based on vehicle
3. Booking details are confirmed
4. Data is stored in browser (localStorage)
5. Success message appears
6. You receive booking notification

### Accessing Booking Data
Bookings are saved in the browser's localStorage. To view:
1. Open website in browser
2. Press `F12` (Developer Tools)
3. Go to `Application` tab
4. Click `Local Storage`
5. Find bookings data

---

## 🌐 Hosting Options

### Free Hosting Services
1. **Netlify** - Drag and drop your folder
2. **GitHub Pages** - Push to GitHub repository
3. **000webhost** - Free PHP hosting
4. **Vercel** - Frontend hosting

### Simple Steps for GitHub Pages
1. Create GitHub account (if not exists)
2. Create new repository named `appa-auto`
3. Upload files: `index.html`, `styles.css`, `script.js`, and `images` folder
4. Go to repository settings → Pages
5. Select `main` branch and `/root` folder
6. Your site will be live at: `yourusername.github.io/appa-auto`

---

## 📱 Mobile Friendly
- Website automatically adapts to all screen sizes
- Touch-friendly buttons and forms
- Easy navigation on phones and tablets
- Smooth scrolling

---

## ✨ Features

✅ Responsive Design (Mobile, Tablet, Desktop)  
✅ Easy Booking System  
✅ Vehicle Gallery  
✅ Location Information  
✅ Contact Details  
✅ 24/7 Service Indicator  
✅ Form Validation  
✅ Local Data Storage  
✅ Smooth Animations  
✅ User-Friendly Interface (Works for all literacy levels)  

---

## 🎯 Tips for Better Experience

1. **Add Your Images** - Upload high-quality vehicle photos for better appeal
2. **Update Phone Number** - Add actual contact number for bookings
3. **Customize Colors** - Match your brand colors in CSS
4. **Add More Content** - You can add testimonials, pricing, or more details
5. **Marketing** - Share the website link on social media, WhatsApp, etc.

---

## 📧 Support

For any issues or customizations needed:
- Check your browser console (F12) for error messages
- Ensure all files are in the same folder
- Make sure image files are in the `images` folder
- Verify file names exactly match the HTML references

---

## 🎉 Welcome!

Thank you for using Appa Auto Travel Booking Website.  
**Your trusted travel partner in Virudhunagar!**

Safe Journey, Every Time! 🚗

---

*Created for Appa Auto - Virudhunagar*  
*Owner: Muthuveeran K*
