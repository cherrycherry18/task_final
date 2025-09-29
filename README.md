# 🪑 Furniture Store - Full Stack E-commerce Website

A modern, responsive furniture e-commerce website built with Next.js, Node.js, Express, and MySQL.

## 🚀 Features

- **Single Page Application (SPA)** - All sections load dynamically on one page
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Dynamic Content** - All data fetched from MySQL database via REST APIs
- **Luxury Design** - Brown ocean theme with premium typography
- **Smooth Navigation** - Smooth scrolling between sections

## 📁 Project Structure

```
assign/
├── frontend/                 # Next.js React application
│   ├── app/                 # Next.js 13+ app directory
│   ├── components/          # React components
│   └── ...
├── backend/                 # Node.js Express API
│   ├── src/                 # Source code
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Database models
│   │   └── config/          # Configuration
│   └── sql/                 # Database schema and seed data
├── assets/                  # Images and static assets
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Google Fonts** - Playfair Display (serif) + Inter (sans-serif)

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **mysql2** - MySQL driver
- **CORS** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MySQL (v8 or higher)
- Git

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Set Up Database

**Option A: Using the provided script**
```bash
# Run the setup script (Windows)
setup-database.bat

# Or manually run SQL files
mysql -u root -p < backend/sql/schema.sql
mysql -u root -p < backend/sql/seed.sql
```

**Option B: Manual setup**
1. Open MySQL command line or phpMyAdmin
2. Run the SQL commands from `backend/sql/schema.sql`
3. Run the SQL commands from `backend/sql/seed.sql`

### 3. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Server runs on http://localhost:4000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Application runs on http://localhost:3000
```

### 4. Open in Browser
Visit `http://localhost:3000` to see the application.

## 📊 Database Schema

The application uses the following MySQL tables:

- **hero** - Hero section content
- **new_collections** - Product collections
- **why_choose_us** - Feature highlights
- **rooms** - Room categories
- **categories** - Product categories
- **reviews** - Customer reviews
- **footer_links** - Footer navigation

## 🎨 Design System

### Color Palette
- **Primary Brown**: #6e4025 (brown-ocean)
- **Light Brown**: #875333 (brown-ocean-light)
- **Dark Brown**: #4f2d1a (brown-ocean-dark)
- **Cream**: #fdf8f6 (background)
- **White**: #ffffff (cards, buttons)

### Typography
- **Headings**: Playfair Display (serif, 600-700 weight)
- **Body Text**: Inter (sans-serif, 400-500 weight)

### Components
- **Buttons**: Rounded-full with hover animations
- **Cards**: White background, rounded-xl, shadow-md
- **Sections**: Proper spacing with py-16 px-6

## 🔧 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/hero` | GET | Hero section data |
| `/api/collections` | GET | New collections |
| `/api/why-choose-us` | GET | Why choose us features |
| `/api/rooms` | GET | Shop by room categories |
| `/api/categories` | GET | Shop by categories |
| `/api/reviews` | GET | Customer reviews |
| `/api/footer` | GET | Footer links |

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column)
- **Tablet**: 640px - 1024px (2 columns)
- **Desktop**: > 1024px (3-4 columns)

## 🎯 Key Features

### Single Page Application
- All sections load on the home page
- Smooth scrolling navigation
- No page refreshes

### Dynamic Content
- All data fetched from MySQL database
- Real-time loading states
- Error handling

### Premium Design
- Luxury furniture brand aesthetic
- Warm brown color palette
- Professional typography
- Smooth animations

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL is running
   - Check database credentials in `backend/src/config/db.js`
   - Verify database exists: `furniture_store`

2. **Images Not Loading**
   - Check if backend is running on port 4000
   - Verify assets are in the correct folder
   - Check Next.js rewrites in `frontend/next.config.js`

3. **API Errors**
   - Check browser console for errors
   - Verify backend server is running
   - Check API endpoint URLs

### Development Tips

- Use `npm run dev` for development with hot reload
- Check browser developer tools for errors
- Use MySQL workbench or phpMyAdmin to verify data
- Check terminal output for server logs

## 📝 License

This project is for educational purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy Coding! 🪑✨**

"# Assignment_task" 
