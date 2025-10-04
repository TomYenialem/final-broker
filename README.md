# Quarter Real Estate - Next.js Frontend

This is a Next.js project that converts the Quarter Real Estate HTML template into a modern React TypeScript application. The project features a property listing page with left sidebar filtering functionality.

## 🚀 Project Overview

This project converts the `shop-left-sidebar.html` from the Quarter Real Estate Bootstrap v5 template into a fully functional Next.js React component while maintaining the original design and functionality.

### Key Features

- **Property Listing Grid**: Display properties with images, details, and pricing
- **Advanced Filtering Sidebar**: Filter by property type, amenities, price range, bed/bath, and category
- **Responsive Design**: Mobile-first approach with Bootstrap 5 integration
- **Modern React Architecture**: TypeScript, Next.js 15, and modern React patterns
- **Asset Optimization**: Proper handling of images, fonts, and CSS

## 📁 Project Structure

```
broker-app-frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with CSS imports
│   │   ├── page.tsx            # Home page rendering ShopLeftSidebar
│   │   └── globals.css         # Global styles and Bootstrap integration
│   └── components/
│       └── ShopLeftSidebar.tsx # Main converted component
├── public/
│   ├── css/                    # Original template CSS files
│   ├── js/                     # Original template JavaScript files
│   ├── fonts/                  # Custom fonts (Flaticon, Icomoon)
│   └── img/                    # All template images and assets
└── package.json
```

## 🛠️ Technology Stack

- **Framework**: Next.js 15.5.4
- **Language**: TypeScript
- **Styling**: Bootstrap 5.3.2 + Custom CSS
- **Icons**: Font Awesome 6.0.0 + Custom Flaticon/Icomoon
- **Fonts**: Poppins (Google Fonts)
- **Build Tool**: Next.js built-in bundler

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd broker-app-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🔧 Development Workflow

### Component Conversion Process

1. **HTML Analysis**: Analyzed the original `shop-left-sidebar.html` structure
2. **Asset Migration**: Copied all CSS, JS, fonts, and images to `/public` directory
3. **React Conversion**: Converted HTML to JSX with proper React patterns:

   - Replaced `<a>` tags with Next.js `<Link>` components
   - Converted `<img>` tags to Next.js `<Image>` components
   - Added proper TypeScript types and interfaces
   - Implemented client-side script loading

4. **Bootstrap Integration**:

   - Installed Bootstrap 5.3.2 via npm
   - Configured global CSS imports
   - Ensured responsive grid system compatibility

5. **Asset Configuration**:
   - Set up Next.js image optimization
   - Configured static asset serving
   - Added proper font loading

### Key Implementation Details

- **Client-Side Scripts**: External JavaScript files are loaded dynamically using `useEffect`
- **Image Optimization**: All images use Next.js `Image` component for optimization
- **Responsive Design**: Maintains original Bootstrap responsive classes
- **TypeScript**: Full type safety with proper component interfaces

## 📱 Features

### Property Listing

- Grid view of property listings
- Property images with hover effects
- Property details (beds, baths, square footage)
- Pricing information
- Agent information display

### Filtering Sidebar

- **Property Type**: House, Single Family, Apartment, Office Villa, Luxury Home, Studio
- **Amenities**: Dishwasher, Floor Coverings, Internet, Build Wardrobes, Supermarket, Kids Zone
- **Price Range**: Low Budget, Medium, High Budget with price slider
- **Bed/Bath**: Single, Double, Up To 3, Up To 5
- **Category**: Buying, Renting, Selling

### Navigation

- Responsive header with mobile menu
- Multi-level dropdown navigation
- Search functionality
- User account menu
- Shopping cart integration

## 🎨 Styling

The project maintains the original Quarter template styling:

- **Custom CSS**: All original template CSS files are preserved
- **Bootstrap 5**: Latest Bootstrap version for responsive grid
- **Custom Fonts**: Flaticon and Icomoon icon fonts
- **Font Awesome**: Social media and UI icons
- **Google Fonts**: Poppins font family

## 🚀 Build & Deployment

### Development Build

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

### Build Verification

```bash
npm run build
# Check for TypeScript errors and build success
```

## 🔍 Troubleshooting

### Common Issues

1. **Font Loading Issues**: Ensure all font files are in `/public/fonts/`
2. **Image Not Loading**: Check image paths and Next.js image configuration
3. **CSS Not Applied**: Verify CSS imports in `layout.tsx`
4. **JavaScript Errors**: Check console for script loading issues

### Development Tips

- Use browser dev tools to inspect responsive behavior
- Check Network tab for asset loading issues
- Verify TypeScript compilation with `npm run build`

## 📄 License

This project is based on the Quarter Real Estate HTML Template. Please ensure you have proper licensing for commercial use.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues related to:

- **Next.js**: Check [Next.js Documentation](https://nextjs.org/docs)
- **Bootstrap**: Check [Bootstrap Documentation](https://getbootstrap.com/docs)
- **Template Issues**: Refer to original Quarter template documentation
