# 🎉 Welcome Back Silpooo! - Countdown Website

A playful, animated countdown website celebrating Shilpu's arrival on December 30, 2025 at 09:40 IST.

## ✨ Features

- **Real-time Countdown Timer**: Counts down to Dec 30, 2025 09:40 IST
- **Rotating Messages**: Funny, playful messages that rotate every 10 seconds
- **Animated Flight Path**: SVG animation showing the journey from Saudi Arabia to India
- **Image Gallery**: Lazy-loaded photo gallery with hover effects
- **Celebration Mode**: When countdown hits zero:
  - Confetti animation
  - Fireworks display
  - Celebratory sound effect
  - Modal with share functionality
  - Prank mode (fake delay banner)
- **Fully Responsive**: Mobile-first design
- **Accessible**: Keyboard navigation, reduced motion support, proper ARIA labels

## 🚀 How to Use

### Option 1: Open Locally
Simply open `index.html` in your web browser. All files are self-contained.

### Option 2: Use a Local Server
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🌐 Hosting Options

### 1. **Netlify** (Recommended - Free & Easy)
1. Go to [netlify.com](https://www.netlify.com/)
2. Sign up for free
3. Drag and drop the entire folder
4. Get instant deployment with a custom URL

### 2. **Vercel** (Free)
1. Go to [vercel.com](https://vercel.com/)
2. Sign up with GitHub
3. Import your project
4. Deploy instantly

### 3. **GitHub Pages** (Free)
1. Create a GitHub repository
2. Upload all files
3. Go to Settings → Pages
4. Select main branch
5. Your site will be live at `username.github.io/repo-name`

### 4. **Surge.sh** (Free, Command Line)
```bash
npm install -g surge
cd /path/to/shilpoo
surge
```

### 5. **Firebase Hosting** (Free)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 📁 File Structure

```
shilpoo/
├── index.html      # Main HTML file
├── style.css       # All styles and animations
├── script.js       # Countdown logic and interactions
└── README.md       # This file
```

## 🎨 Customization

### Change Target Date/Time
Edit `script.js` line 2:
```javascript
const targetDate = new Date('2025-12-30T09:40:00+05:30').getTime();
```

### Add More Rotating Messages
Edit `script.js` lines 5-12:
```javascript
const subtexts = [
    "Your message here 🎉",
    // Add more...
];
```

### Change Colors
Edit CSS variables in `style.css` lines 10-17:
```css
:root {
    --primary-pink: #FF6B9D;
    --primary-purple: #C371F5;
    /* etc... */
}
```

## 🎯 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Responsive

The site is fully responsive and optimized for:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## ♿ Accessibility

- Keyboard navigation support
- `prefers-reduced-motion` support for users sensitive to animations
- Proper focus indicators
- Semantic HTML structure

## 🎊 What Happens at Countdown Zero?

1. Confetti rains from the top
2. Fireworks explode across the screen
3. Celebratory sound plays
4. Modal appears with:
   - Celebration message
   - Share text with copy button
   - Prank toggle (shows fake delay banner)

## 💡 Tips

- Share the URL with friends before the countdown ends!
- The prank toggle in the celebration modal shows a funny "delayed" banner
- All animations respect user's motion preferences
- Images are lazy-loaded for better performance

## 🐛 Troubleshooting

**Images not loading?**
- Check internet connection (images are loaded from Google Drive)
- Ensure the Drive links have proper permissions

**Countdown not working?**
- Check browser console for errors
- Ensure JavaScript is enabled
- Verify the target date is in the future

**Animations laggy?**
- Try closing other browser tabs
- Reduce browser zoom level
- Check if hardware acceleration is enabled

## 📄 License

Free to use and modify for personal purposes.

---

Made with ❤️ for Silpooo's grand arrival! 🛬✨
