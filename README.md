# React + Tailwind CSS - 3 Page Application

A modern, responsive React application with 3 pages built using Vite, React Router, and Tailwind CSS.

## 📁 Project Structure

```
FIGMADESING/
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Navigation component
│   ├── pages/
│   │   ├── Pricing.jsx         # Pricing page with plans
│   │   ├── Testimonials.jsx    # Customer testimonials
│   │   └── WaitingList.jsx     # Waiting list signup form
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx               # Entry point
│   └── index.css              # Tailwind imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Pages

### 1. **Pricing Page** (`/pricing`)
- 3 pricing tiers (Free, Pro, Enterprise)
- Feature comparison cards
- FAQ section
- Responsive grid layout

### 2. **Testimonials Page** (`/testimonials`)
- Customer reviews with ratings
- Statistics section (users, rating, satisfaction)
- Call-to-action section
- Avatar images from pravatar.cc

### 3. **Waiting List Page** (`/waiting-list`)
- Sign-up form with validation
- Benefits showcase
- Social proof counter
- Success state after submission

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. Open PowerShell in this folder and install dependencies:
```powershell
npm install
```

2. Start the development server:
```powershell
npm run dev
```

3. Open your browser and visit:
```
http://localhost:5173
```

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the brand colors:
```javascript
colors: {
  brand: {
    DEFAULT: '#2563EB',  // Change this to your brand color
    // ... other shades
  }
}
```

### Content
- **Pricing plans**: Edit `src/pages/Pricing.jsx` - modify the `plans` array
- **Testimonials**: Edit `src/pages/Testimonials.jsx` - modify the `testimonials` array
- **Form fields**: Edit `src/pages/WaitingList.jsx` - modify the form structure

### Images
Replace placeholder images in:
- `Testimonials.jsx` - uses pravatar.cc
- Add your own images to `/public` folder and import them

## 🔧 Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS v3** - Utility-first CSS framework
- **Inter Font** - Typography (via Google Fonts)

## 📱 Responsive Design

All pages are fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Next Steps

1. **Connect Backend**: Add API integration for the waiting list form
2. **Analytics**: Add Google Analytics or similar tracking
3. **SEO**: Add meta tags, Open Graph images
4. **Images**: Replace placeholder images with your Figma exports
5. **Animation**: Add Framer Motion for smooth transitions
6. **Testing**: Add Jest/React Testing Library

## 📄 File Descriptions

- **Navbar.jsx** - Top navigation with active state highlighting
- **Pricing.jsx** - Pricing cards with features and CTAs
- **Testimonials.jsx** - Grid of customer reviews with ratings
- **WaitingList.jsx** - Form with validation and success state
- **App.jsx** - Main routing configuration
- **index.css** - Tailwind directives and global styles

## 🤝 Contributing

To customize based on your Figma designs:
1. Review the PNG exports in the root folder
2. Update colors, spacing, and typography in components
3. Replace placeholder content with your actual copy
4. Add any additional sections or components as needed

## 📝 Notes

- The app uses Tailwind CDN in development but builds optimized CSS for production
- Form submission currently logs to console - connect to your backend API
- Images are loaded from external CDN (pravatar.cc) - replace with your own assets

---

**Built with ❤️ using React + Tailwind CSS**
