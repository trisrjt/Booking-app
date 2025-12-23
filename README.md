# 🌍 Travel Booking Hub

A modern React-based booking application for hotels, flights, and trains. Built with React (CDN), HTML, CSS, and JavaScript — no build tools required!

## ✨ Features

- **🏨 Hotel Booking** - Complete hotel reservation system with room preferences
- **✈️ Flight Booking** - One-way and round-trip flight reservations
- **🚆 Train Booking** - Train ticket booking with class selection
- **📱 Responsive Design** - Works perfectly on all devices
- **✅ Form Validation** - Built-in validation for all required fields
- **🎨 Modern UI** - Beautiful gradient design with smooth animations

## 🚀 Quick Start

### Option 1: Double-Click (Simplest)
1. Navigate to `public/` folder
2. Double-click `index.html` to open in your browser

### Option 2: VS Code Live Server (Recommended)
1. Install "Live Server" extension in VS Code
2. Right-click `public/index.html`
3. Select "Open with Live Server"
4. App opens at `http://localhost:5500`

### Option 3: Python HTTP Server
```powershell
cd "e:\booking app\public"
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

### Option 4: Node.js HTTP Server
```powershell
cd "e:\booking app\public"
npx serve
```

## 📁 Project Structure

```
booking app/
├── public/
│   ├── index.html        # Main HTML file with React CDN
│   ├── app.jsx           # React components (Hotel, Flight, Train forms)
│   ├── styles/
│   │   └── app.css       # All styling
│   ├── assets/
│   │   └── images/       # Images and icons
│   └── favicon.svg       # App icon
└── README.md
```

## 🎯 How to Use

1. **Select Booking Type**: Click on Hotel, Flight, or Train tabs
2. **Fill the Form**: Complete all required fields (marked with *)
3. **Submit**: Click the submit button to see confirmation
4. **New Booking**: Click "Make Another Booking" to start over

## 🛠️ Tech Stack

- **React 18** (CDN - no build required)
- **Babel Standalone** (for JSX transformation)
- **Pure CSS** (no frameworks)
- **Vanilla JavaScript**

## 🎨 Customization

### Change Colors
Edit CSS variables in `public/styles/app.css`:
```css
:root {
  --accent: #3b82f6;        /* Primary color */
  --bg-dark: #0a0e1a;       /* Background */
  --text-primary: #f0f2f7;  /* Text color */
}
```

### Add API Integration
In `public/app.jsx`, modify the `handleSubmit` functions to send data to your backend:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  const response = await fetch('YOUR_API_URL', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  // Handle response
};
```

### Add More Fields
Simply add new form groups in the respective component:
```javascript
<div className="form-group">
  <label>New Field</label>
  <input name="newField" value={formData.newField} onChange={handleChange} />
</div>
```

## 📝 Form Fields

### Hotel Booking
- Guest info, destination, check-in/out dates, room type, guests count

### Flight Booking
- Passenger info, trip type, departure/arrival, class selection

### Train Booking
- Passenger info, journey type, stations, class preferences

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## 📄 License

Free to use for personal and commercial projects.

## 🤝 Contributing

Feel free to fork and enhance with additional features like:
- Payment integration
- Real-time price calculations
- Multi-language support
- Email confirmations
- Booking history

---

**Enjoy booking! 🎉**
