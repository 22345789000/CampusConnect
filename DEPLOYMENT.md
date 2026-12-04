# CampusConnect Deployment Guide

## Quick Start

### Option 1: Direct File Opening (Easiest)

Simply open `index.html` in any modern web browser:

```
C:\Users\Shreyash\Desktop\Piyush\CampusConnect\index.html
```

### Option 2: Local Server (Recommended)

#### Using Python (if available):

```bash
cd C:\Users\Shreyash\Desktop\Piyush\CampusConnect
python -m http.server 8000
```

Visit: `http://localhost:8000`

#### Using Node.js:

```bash
npm install -g serve
serve .
```

Or use npx without installing:

```bash
npx serve .
```

#### Using PHP:

```bash
php -S localhost:8000
```

## Default Login Credentials

### Admin Account (Full Access)
- **Email**: `admin@campus.edu`
- **Password**: `admin`

### Student Account (Regular User)
- **Email**: `student@campus.edu`
- **Password**: `student`

## Features Overview

### For Students:
1. **Browse Categories** - Explore different interest groups
2. **Join Groups** - Connect with fellow students
3. **View Events** - See upcoming campus activities
4. **Access Resources** - Find study spaces, labs, and facilities
5. **Register Account** - Create your own profile

### For Administrators:
1. **Admin Dashboard** - Full control panel (auto-accessible when logging in as admin)
2. **Add/Edit Events** - Manage campus calendar
3. **Manage Groups** - Create, edit, or delete interest groups
4. **View Users** - See all registered students and staff
5. **Customize Settings** - Change portal name and settings

## Project Structure

```
CampusConnect/
├── index.html          # Main entry point
├── styles.css          # All styling
├── app.js              # Application logic
├── admin.html          # Standalone admin panel
├── README.md           # Project documentation
└── DEPLOYMENT.md       # This file
```

## Customization Guide

### Change Colors

Edit `styles.css`, lines 3-20:

```css
:root {
    --primary: #6366f1;      /* Main brand color */
    --secondary: #ec4899;    /* Accent color */
    --accent: #14b8a6;       /* Third accent */
}
```

### Add New Categories

Edit `app.js`, find `renderCategories()` function:

```javascript
const categories = [
    { name: 'Your Category', icon: '🎯', desc: 'Description' },
    // Add more categories...
];
```

### Add More Groups

Edit `app.js`, find the `groups` array in `AppState`:

```javascript
{ id: 7, name: 'New Group', icon: '🎸', description: '...', members: 0, active: true },
```

### Change Event Data

Same file, find the `events` array:

```javascript
{ id: 6, title: 'Your Event', date: '...', location: '...', description: '...', icon: '...' },
```

## Adding Images

1. Place images in the `assets/` folder
2. Update image references in HTML or use `load_file_attachment` for session attachments
3. For user avatars, the system automatically generates initials-based avatars using ui-avatars.com

## Browser Compatibility

Tested and working on:
- ✅ Chrome (all versions)
- ✅ Firefox (all versions)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## Performance Tips

1. **For Large Groups**: Add group pagination in the future
2. **Optimize Images**: Use WebP format for better performance
3. **Cache Static Assets**: Add service worker for offline support

## Troubleshooting

### Styles Not Loading
- Check that `styles.css` is in the same folder as `index.html`
- Clear browser cache (Ctrl+F5)

### JavaScript Errors
- Open browser console (F12) to see errors
- Ensure `app.js` is present and not corrupted
- Check for missing dependencies in the code

### User Not Logging In
- Verify credentials are correct
- Check browser console for JavaScript errors
- Try using the default admin credentials

### Events Not Displaying
- Open browser console
- Check that `events` array has data in `app.js`
- Events are loaded from localStorage, so first load creates defaults

## Advanced Features

### Adding a Service Worker (Offline Support)

Create `sw.js`:

```javascript
const cacheName = 'campusconnect-v1';
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});
```

Register in `index.html` head:

```html
<script>
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js');
    }
</script>
```

### Adding Analytics

Add Google Analytics or similar to the head section:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA-ID"></script>
```

## Version Information

- **Version**: 1.0.0
- **Last Updated**: December 2026
- **Developer**: Shreyash
- **For**: BCA Semester 3 Web Development

## Credits

Built with:
- HTML5, CSS3, JavaScript (Vanilla)
- Google Fonts (Inter)
- UI Avatars API
- No external dependencies!

## License

MIT License - Free for educational use.

---

**Happy Coding!** 🚀

For questions or issues, check the README.md file.
