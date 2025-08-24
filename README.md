# BookReader - Your Digital Library

A modern, responsive book reading website built with React, TypeScript, and Tailwind CSS. Discover, browse, and purchase books with a clean, user-friendly interface.

## 🚀 Features

### Core Functionality
- **User Authentication**: Login and signup with form validation
- **Book Browsing**: Browse books by categories with filtering and sorting
- **Search Functionality**: Search books by title, author, or description
- **Shopping Cart**: Add books to cart, manage quantities, and checkout
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Pages & Components
- **Home Page**: Hero section, featured books, and category browsing
- **About Page**: Company information and mission statement
- **Login/Signup**: User authentication with social login options
- **Book Details**: Comprehensive book information with purchase options
- **Category Pages**: Filtered book listings with sorting options
- **Search Results**: Advanced search with multiple filters
- **Shopping Cart**: Cart management with order summary

### Technical Features
- **TypeScript**: Type-safe development
- **React Router**: Client-side routing
- **Context API**: State management for auth and cart
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icons
- **Responsive Design**: Mobile-first approach

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Build Tool**: Create React App

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd book-reader-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation bar with search
│   └── Footer.tsx      # Footer with links
├── contexts/           # React context providers
│   ├── AuthContext.tsx # Authentication state
│   └── CartContext.tsx # Shopping cart state
├── data/              # Static data
│   └── books.ts       # Sample book data
├── pages/             # Page components
│   ├── Home.tsx       # Landing page
│   ├── About.tsx      # About page
│   ├── Login.tsx      # Login form
│   ├── Signup.tsx     # Registration form
│   ├── BookDetails.tsx # Individual book page
│   ├── Cart.tsx       # Shopping cart
│   ├── Category.tsx   # Category browsing
│   └── SearchResults.tsx # Search results
├── App.tsx            # Main app component
├── index.tsx          # Entry point
└── index.css          # Global styles
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Secondary**: Purple gradient (#d946ef to #c026d3)
- **Accent**: Yellow (#fbbf24) for highlights
- **Neutral**: Gray scale for text and backgrounds

### UI Components
- **Cards**: Book display with hover effects
- **Buttons**: Primary, secondary, and outline variants
- **Forms**: Clean input fields with validation
- **Navigation**: Sticky navbar with mobile menu
- **Icons**: Consistent iconography throughout

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: Full-featured layout with sidebar navigation
- **Tablet**: Adapted grid layouts and touch-friendly interactions
- **Mobile**: Stacked layouts with hamburger menu

## 🛒 Shopping Features

### Cart Functionality
- Add/remove books from cart
- Update quantities
- Real-time price calculation
- Persistent cart state (localStorage)
- Checkout process (simulated)

### Book Management
- Browse by categories
- Search functionality
- Sort by price, rating, title
- Filter by price range
- Book details with ratings

## 🔐 Authentication

### Features
- User registration and login
- Form validation
- Password visibility toggle
- Social login options (UI only)
- Persistent login state

### Security
- Client-side validation
- Secure password handling
- Session management

## 🎯 Future Enhancements

- **Backend Integration**: Real API endpoints
- **Payment Processing**: Stripe integration
- **User Reviews**: Rating and review system
- **Wishlist**: Save books for later
- **Reading Progress**: Track reading progress
- **E-book Reader**: Built-in PDF/epub reader
- **Recommendations**: AI-powered book suggestions
- **Social Features**: User profiles and sharing

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support or questions, please open an issue in the repository or contact the development team.

---

**BookReader** - Your gateway to a world of knowledge, imagination, and endless possibilities through the power of reading.
