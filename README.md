# Clothify - Premium E-Commerce Fashion Platform

A modern, responsive e-commerce web application built with React, Tailwind CSS, and Supabase. Features a premium design with 3D effects, smooth animations, and a complete shopping experience.

![Clothify](https://img.shields.io/badge/Clothify-Fashion-purple)
![React](https://img.shields.io/badge/React-18+-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-cyan)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green)

## ✨ Features

### Customer Features
- 🏠 **Home Page** - Hero slider, category cards, featured & trending products
- 🛍️ **Product Browsing** - Advanced filters, sorting, search functionality
- 👗 **Product Details** - Image carousel, size/color selection, reviews
- 🛒 **Shopping Cart** - Add, update, remove items with real-time calculations
- ❤️ **Wishlist** - Save favorite products
- 💳 **Checkout** - Address management, order summary (COD placeholder)
- 📦 **Order Tracking** - View order history and status
- 👤 **User Profile** - Manage account details
- 🔐 **Authentication** - Email/password login, registration

### Admin Features
- 📊 **Dashboard** - Overview of products, orders, revenue
- ➕ **Product Management** - Add, edit, delete products
- 📸 **Image Upload** - Supabase Storage integration
- 📋 **Order Management** - Update order status
- ⭐ **Review Moderation** - Approve/reject reviews

### Design Features
- 🎨 **Premium UI** - Glassmorphism, gradients, neon accents
- 🎭 **3D Effects** - Card hover animations, tilt effects
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 📱 **Fully Responsive** - Works on all device sizes
- ⚡ **Smooth Animations** - Framer Motion transitions
- 🎯 **Fluid Typography** - CSS clamp() for responsive text

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Custom 3D CSS
- **Routing**: React Router v6
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: pnpm

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- pnpm (installed globally)
- A Supabase account

## 🚀 Getting Started

### 1. Clone the Repository

```bash
cd d:/Projects/outfit
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API
3. Copy your project URL and anon key

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Set Up Database

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the schema file: `supabase/schema.sql`
4. Run the policies file: `supabase/policies.sql`

### 6. Set Up Storage

1. Go to Storage in Supabase dashboard
2. Create a new bucket called `products`
3. Set it to public
4. Configure CORS if needed

### 7. Create Admin User

After registering your first user, run this SQL in Supabase SQL Editor:

```sql
UPDATE users 
SET is_admin = TRUE 
WHERE email = 'your-admin-email@example.com';
```

### 8. Run Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
outfit/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable components (Button, Card, Input, etc.)
│   │   ├── layout/          # Layout components (Navbar, Footer)
│   │   └── product/         # Product-specific components
│   ├── context/             # React Context providers
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── WishlistContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/               # Page components
│   │   ├── auth/            # Authentication pages
│   │   ├── admin/           # Admin panel pages
│   │   └── ...              # Customer pages
│   ├── config/              # Configuration files
│   ├── utils/               # Utility functions and constants
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles with 3D effects
├── supabase/                # Database schema and policies
├── public/                  # Static assets
└── package.json
```

## 🎨 Design System

### Colors
- **Primary**: Purple gradient (#8b5cf6)
- **Accent**: Pink gradient (#ec4899)
- **Neon**: Custom neon colors for CTAs

### Typography
- **Headings**: Outfit font family
- **Body**: Inter font family
- **Responsive**: CSS clamp() for fluid sizing

### Components
- All components support dark mode
- 3D hover effects on cards
- Glassmorphism for overlays
- Smooth transitions and animations

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- User-specific data access
- Admin-only routes and operations
- Secure authentication with Supabase Auth

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 📝 Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## 🎯 Roadmap

- [ ] Complete all page implementations
- [ ] Add product detail page with reviews
- [ ] Implement checkout flow
- [ ] Add payment gateway integration
- [ ] Email notifications
- [ ] Advanced search with filters
- [ ] Product recommendations
- [ ] Order tracking with real-time updates
- [ ] Mobile app version

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from modern e-commerce platforms
- Icons by Lucide
- Fonts from Google Fonts

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using React, Tailwind CSS, and Supabase**
