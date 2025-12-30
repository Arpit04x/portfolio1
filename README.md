# Modern Portfolio Website

A sleek, modern personal portfolio website featuring a dark mode theme, glassmorphism effects, smooth animations, and a clean minimalist design inspired by top tech creators and startup founders. Includes a full-stack backend with Express.js, MongoDB support, and email notifications.

## Features

### Frontend
- 🎨 **Dark Mode Theme** - Beautiful dark color scheme with soft gradients
- ✨ **Glassmorphism Cards** - Modern frosted glass effect on interactive elements
- 🎭 **Smooth Animations** - Micro-interactions and scroll-triggered animations
- 📱 **Fully Responsive** - Optimized for all device sizes
- 🚀 **Performance Optimized** - Lightweight and fast loading
- 🎯 **Modern Typography** - Clean Inter font family
- 🌈 **Gradient Accents** - Subtle gradient overlays and highlights

### Backend
- 🔌 **RESTful API** - Express.js server with organized routes
- 💾 **Database Support** - MongoDB integration with JSON fallback
- 📧 **Email Notifications** - Contact form submissions via Nodemailer
- ✅ **Form Validation** - Server-side validation with express-validator
- 🔒 **Security** - Helmet.js for security headers, CORS configuration
- 📊 **Project Management** - API endpoints for managing projects

## Sections

1. **Hero Section** - Bold introduction with animated gradient orbs
2. **Projects** - Interactive project cards with hover effects
3. **About** - Skills showcase and professional timeline
4. **Contact** - Contact form with backend integration and social media links

## Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (optional) - For database storage. If not installed, the app will use JSON file storage.

### Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure:
   - `PORT` - Server port (default: 5000)
   - `MONGODB_URI` - MongoDB connection string (optional)
   - `EMAIL_*` - Email configuration for contact form (optional)

4. **Start the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Open your browser**
   - Frontend: `http://localhost:5000`
   - API: `http://localhost:5000/api`

### Quick Start (Without Backend)

If you just want to view the frontend without the backend:

1. Open `index.html` directly in your browser, or
2. Use a simple HTTP server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx http-server
   ```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5000

# MongoDB (Optional - uses JSON storage if not provided)
MONGODB_URI=mongodb://localhost:27017/portfolio

# Email (Optional - for contact form notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_RECIPIENT=your-email@gmail.com
EMAIL_NAME=Your Name
```

### Email Setup (Gmail Example)

1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password: [Google App Passwords](https://myaccount.google.com/apppasswords)
3. Use the app password in `EMAIL_PASS`

### MongoDB Setup (Optional)

**Option 1: Local MongoDB**
```bash
# Install MongoDB locally
# Then update MONGODB_URI in .env
MONGODB_URI=mongodb://localhost:27017/portfolio
```

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get connection string
3. Update `MONGODB_URI` in `.env`

**Option 3: JSON Storage (No MongoDB)**
- If `MONGODB_URI` is not set, the app automatically uses JSON file storage
- Contact submissions saved to `data/contacts.json`
- No database installation required!

## Customization

### Personal Information

1. **Hero Section** (`index.html`):
   - Update the hero title and subtitle text
   - Modify the call-to-action buttons

2. **Projects**:
   - **Static**: Edit project cards in `index.html`
   - **Dynamic**: Use API endpoints to manage projects
   - Edit `data/projects.json` or use API to add/update projects

3. **About Section** (`index.html`):
   - Update the about description
   - Modify skills in the skills grid
   - Update timeline items with your experience

4. **Contact Section** (`index.html`):
   - Update social media links
   - Contact form automatically connects to backend API

### Colors & Styling

Edit `styles.css` and modify the CSS variables in `:root`:

```css
:root {
    --bg-primary: #0a0a0f;
    --accent-primary: #6366f1;
    --accent-secondary: #8b5cf6;
    /* ... more variables */
}
```

### Fonts

The website uses Google Fonts (Inter). To change the font:

1. Update the Google Fonts link in `index.html`
2. Update the `font-family` in `styles.css`

## Backend API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello, I'm interested in working with you!"
  }
  ```
- `GET /api/contact` - Get all contact submissions (admin)
- `GET /api/contact/:id` - Get single contact submission

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Health Check
- `GET /api/health` - Server health status

## File Structure

```
portfolio/
│
├── Frontend
│   ├── index.html          # Main HTML structure
│   ├── styles.css          # All styling and animations
│   └── script.js           # JavaScript interactions & API calls
│
├── Backend
│   ├── server.js           # Express server entry point
│   ├── config/
│   │   └── database.js      # MongoDB connection
│   ├── routes/
│   │   ├── contact.js      # Contact form routes
│   │   └── projects.js     # Projects API routes
│   ├── models/
│   │   └── Contact.js      # Contact model (MongoDB/JSON)
│   └── data/
│       └── projects.json   # Projects data storage
│
├── Configuration
│   ├── package.json        # Dependencies and scripts
│   ├── .env.example        # Environment variables template
│   └── .gitignore          # Git ignore rules
│
└── README.md               # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Running in Development Mode

```bash
npm run dev
```

This uses `nodemon` to automatically restart the server on file changes.

### Production Deployment

1. **Set environment variables** on your hosting platform
2. **Install dependencies**: `npm install --production`
3. **Start server**: `npm start`

### Recommended Hosting Platforms

- **Frontend + Backend**: Vercel, Netlify, Heroku, Railway
- **Backend Only**: Railway, Render, DigitalOcean, AWS
- **Database**: MongoDB Atlas (free tier available)

## Security Notes

⚠️ **Important for Production:**

1. Add authentication middleware to admin routes (`/api/contact`, `/api/projects`)
2. Enable rate limiting for contact form submissions
3. Use environment variables for all sensitive data
4. Enable HTTPS in production
5. Review and configure Helmet.js security headers
6. Add input sanitization beyond validation

## Performance Tips

- Optimize images before adding them to project cards
- Consider using a CDN for fonts if needed
- Minify CSS and JavaScript for production
- Use MongoDB indexes for better query performance
- Implement caching for frequently accessed data

## License

This project is open source and available for personal and commercial use.

## Credits

- Design inspired by modern tech portfolios
- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- Icons: SVG icons included inline

---

Built with ❤️ and attention to detail

