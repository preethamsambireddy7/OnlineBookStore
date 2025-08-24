export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  pages: number;
  publishedYear: number;
  isbn: string;
}

export const books: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'A story of decadence and excess, Gatsby explores the darker aspects of the Jazz Age, and in its characters the author presents a portrait of the lost generation.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop',
    category: 'Classic',
    rating: 4.5,
    pages: 180,
    publishedYear: 1925,
    isbn: '978-0743273565'
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    description: 'A powerful story of racial injustice and loss of innocence in the American South.',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop',
    category: 'Classic',
    rating: 4.8,
    pages: 281,
    publishedYear: 1960,
    isbn: '978-0446310789'
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    description: 'A dystopian novel about totalitarianism and surveillance society.',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    category: 'Science Fiction',
    rating: 4.6,
    pages: 328,
    publishedYear: 1949,
    isbn: '978-0451524935'
  },
  {
    id: '4',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    description: 'A fantasy novel about a hobbit who embarks on an unexpected journey.',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
    category: 'Fantasy',
    rating: 4.7,
    pages: 310,
    publishedYear: 1937,
    isbn: '978-0547928241'
  },
  {
    id: '5',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    description: 'A romantic novel of manners that follows the emotional development of Elizabeth Bennet.',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=400&fit=crop',
    category: 'Romance',
    rating: 4.4,
    pages: 432,
    publishedYear: 1813,
    isbn: '978-0141439518'
  },
  {
    id: '6',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    description: 'A novel about teenage alienation and loss of innocence in post-World War II America.',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
    category: 'Fiction',
    rating: 4.2,
    pages: 277,
    publishedYear: 1951,
    isbn: '978-0316769488'
  },
  {
    id: '7',
    title: 'Lord of the Flies',
    author: 'William Golding',
    description: 'A novel about the dark side of human nature and the breakdown of civilization.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
    category: 'Fiction',
    rating: 4.3,
    pages: 224,
    publishedYear: 1954,
    isbn: '978-0399501487'
  },
  {
    id: '8',
    title: 'Animal Farm',
    author: 'George Orwell',
    description: 'An allegorical novella about the Russian Revolution and the rise of Stalinism.',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop',
    category: 'Political',
    rating: 4.5,
    pages: 112,
    publishedYear: 1945,
    isbn: '978-0451526342'
  }
];

export const categories = [
  'All',
  'Classic',
  'Fiction',
  'Science Fiction',
  'Fantasy',
  'Romance',
  'Political',
  'Mystery',
  'Biography',
  'History'
];
