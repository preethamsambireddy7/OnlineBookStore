import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Search, ArrowLeft } from 'lucide-react';
import { books, categories } from '../data/books';
import { useCart } from '../contexts/CartContext';

const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const query = searchParams.get('q') || '';

  const searchBooks = (books: any[], searchTerm: string) => {
    const term = searchTerm.toLowerCase();
    return books.filter(book => 
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.description.toLowerCase().includes(term) ||
      book.category.toLowerCase().includes(term)
    );
  };

  const filteredBooks = books.filter(book => {
    // Category filter
    if (selectedCategory !== 'all' && book.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }
    
    // Price filter
    if (priceRange === 'under10' && book.price >= 10) return false;
    if (priceRange === '10to20' && (book.price < 10 || book.price > 20)) return false;
    if (priceRange === 'over20' && book.price <= 20) return false;
    
    return true;
  });

  const searchResults = searchBooks(filteredBooks, query);

  const sortedBooks = [...searchResults].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'author':
        return a.author.localeCompare(b.author);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'relevance':
      default:
        // For relevance, prioritize exact matches
        const queryLower = query.toLowerCase();
        const aTitleMatch = a.title.toLowerCase().includes(queryLower);
        const bTitleMatch = b.title.toLowerCase().includes(queryLower);
        const aAuthorMatch = a.author.toLowerCase().includes(queryLower);
        const bAuthorMatch = b.author.toLowerCase().includes(queryLower);
        
        if (aTitleMatch && !bTitleMatch) return -1;
        if (!aTitleMatch && bTitleMatch) return 1;
        if (aAuthorMatch && !bAuthorMatch) return -1;
        if (!aAuthorMatch && bAuthorMatch) return 1;
        return b.rating - a.rating;
    }
  });

  useEffect(() => {
    // Reset filters when search query changes
    setSortBy('relevance');
    setPriceRange('all');
    setSelectedCategory('all');
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/" className="flex items-center text-primary-600 hover:text-primary-700">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </div>

        {/* Search Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-6 w-6 text-primary-600" />
            <h1 className="text-3xl font-bold text-gray-900">Search Results</h1>
          </div>
          {query && (
            <p className="text-gray-600">
              Showing results for "<span className="font-medium">{query}</span>"
            </p>
          )}
        </div>

        {/* Filters and Sort */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Prices</option>
                <option value="under10">Under $10</option>
                <option value="10to20">$10 - $20</option>
                <option value="over20">Over $20</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="relevance">Relevance</option>
                <option value="title">Title</option>
                <option value="author">Author</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSortBy('relevance');
                  setPriceRange('all');
                  setSelectedCategory('all');
                }}
                className="w-full btn-outline text-sm"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Found {sortedBooks.length} book{sortedBooks.length !== 1 ? 's' : ''}
            {query && ` for "${query}"`}
          </p>
        </div>

        {/* Search Results */}
        {sortedBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedBooks.map((book) => (
              <div key={book.id} className="card overflow-hidden">
                <div className="relative">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded text-sm font-semibold">
                    ${book.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-gray-600 mb-3">by {book.author}</p>
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(book.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {book.rating} ({book.pages} pages)
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {book.description}
                  </p>
                  <div className="flex space-x-3">
                    <Link
                      to={`/book/${book.id}`}
                      className="flex-1 btn-outline text-center"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => addToCart(book)}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="mx-auto h-12 w-12" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              {query 
                ? `We couldn't find any books matching "${query}". Try different keywords or browse our categories.`
                : 'Try searching for a book title, author, or category.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="btn-primary">
                Browse All Books
              </Link>
              <Link to="/category/classic" className="btn-outline">
                Explore Categories
              </Link>
            </div>
          </div>
        )}

        {/* Search Suggestions */}
        {query && sortedBooks.length === 0 && (
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {categories.slice(1).map((category) => (
                <Link
                  key={category}
                  to={`/category/${category.toLowerCase()}`}
                  className="text-center p-4 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-primary-600 font-bold text-sm">
                      {category.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm font-medium">{category}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
