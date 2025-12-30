# Backend Setup Guide

This guide will help you set up the backend server for your portfolio website.

## Quick Start

1. **Install Node.js dependencies**
   ```bash
   npm install
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env
   ```

3. **Start the server**
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

## Database Options

### Option 1: MongoDB (Recommended for Production)

1. **Install MongoDB locally** or use **MongoDB Atlas** (free cloud option)

2. **Update `.env` file:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/portfolio
   # OR for MongoDB Atlas:
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   ```

3. **The app will automatically connect** when you start the server

### Option 2: JSON File Storage (No Database Required)

- **No setup needed!** If `MONGODB_URI` is not set, the app uses JSON files
- Contact submissions saved to `data/contacts.json`
- Projects managed via `data/projects.json`

## Email Configuration (Optional)

To enable email notifications for contact form submissions:

1. **Gmail Setup:**
   - Enable 2-Factor Authentication
   - Generate App Password: https://myaccount.google.com/apppasswords
   - Update `.env`:
     ```env
     EMAIL_HOST=smtp.gmail.com
     EMAIL_PORT=587
     EMAIL_SECURE=false
     EMAIL_USER=your-email@gmail.com
     EMAIL_PASS=your-app-password
     EMAIL_RECIPIENT=your-email@gmail.com
     EMAIL_NAME=Your Name
     ```

2. **Other Email Providers:**
   - Update `EMAIL_HOST`, `EMAIL_PORT`, and `EMAIL_SECURE` accordingly
   - Use your provider's SMTP settings

## API Testing

### Test Contact Form

```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }'
```

### Test Projects API

```bash
# Get all projects
curl http://localhost:5000/api/projects

# Get single project
curl http://localhost:5000/api/projects/project-1
```

### Health Check

```bash
curl http://localhost:5000/api/health
```

## Troubleshooting

### Port Already in Use

If port 5000 is already in use, change it in `.env`:
```env
PORT=3000
```

### MongoDB Connection Issues

- Check if MongoDB is running: `mongod --version`
- Verify connection string in `.env`
- Check firewall settings
- For MongoDB Atlas, ensure your IP is whitelisted

### Email Not Sending

- Verify email credentials in `.env`
- Check spam folder
- For Gmail, ensure App Password is used (not regular password)
- Check email provider's SMTP settings

### CORS Errors

Update `FRONTEND_URL` in `.env` to match your frontend URL:
```env
FRONTEND_URL=http://localhost:8000
```

## Production Deployment

1. **Set environment variables** on your hosting platform
2. **Install production dependencies:**
   ```bash
   npm install --production
   ```
3. **Start server:**
   ```bash
   npm start
   ```

### Recommended Hosting

- **Railway** - Easy deployment, free tier available
- **Render** - Free tier, automatic deployments
- **Heroku** - Popular platform (paid plans)
- **DigitalOcean** - VPS with full control
- **Vercel/Netlify** - For serverless functions

## Security Checklist

Before deploying to production:

- [ ] Add authentication to admin routes
- [ ] Enable rate limiting
- [ ] Use HTTPS
- [ ] Set secure environment variables
- [ ] Review CORS settings
- [ ] Enable Helmet.js security headers
- [ ] Add input sanitization
- [ ] Set up error logging
- [ ] Configure backup for database

