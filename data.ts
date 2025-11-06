import { Product, Category, User, Order } from './types';

export const categories: Category[] = [
  { id: 'cat1', name: 'Electronics', image: 'https://loremflickr.com/300/200/electronics,gadget' },
  { id: 'cat2', name: 'Fashion', image: 'https://loremflickr.com/300/200/fashion,style' },
  { id: 'cat3', name: 'Groceries', image: 'https://loremflickr.com/300/200/groceries,market' },
  { id: 'cat4', name: 'Home & Kitchen', image: 'https://loremflickr.com/300/200/kitchen,home' },
  { id: 'cat5', name: 'Books', image: 'https://loremflickr.com/300/200/books,library' },
  { id: 'cat6', name: 'Beauty', image: 'https://loremflickr.com/300/200/beauty,cosmetics' },
  { id: 'cat7', name: 'Toys & Games', image: 'https://loremflickr.com/300/200/toys,games' },
];

export const products: Product[] = [
  // Electronics
  {
    id: 'prod1',
    name: 'Quantum-Core Laptop Pro',
    description: 'High-performance laptop with a stunning 15.6" 4K display, 12th Gen Intel Core i9 processor, 32GB RAM, and 1TB NVMe SSD. Perfect for professionals and creators.',
    price: 1499.99,
    mrp: 1799.99,
    category: 'Electronics',
    brand: 'Innovatech',
    images: ['https://loremflickr.com/600/600/modern,laptop', 'https://loremflickr.com/600/600/pro,laptop,open', 'https://loremflickr.com/600/600/sleek,laptop'],
    rating: 4.8,
    reviewsCount: 1250,
    stock: 50,
    specs: { 'Processor': 'Intel Core i9', 'RAM': '32GB DDR5', 'Storage': '1TB NVMe SSD', 'Display': '15.6" 4K UHD' },
  },
  {
    id: 'prod2',
    name: 'EchoBuds Wireless Earphones',
    description: 'Crystal-clear audio with active noise cancellation and a comfortable, secure fit. Up to 30 hours of battery life with the charging case.',
    price: 129.99,
    mrp: 159.99,
    category: 'Electronics',
    brand: 'SoundWave',
    images: ['https://loremflickr.com/600/600/wireless,earphones,white', 'https://loremflickr.com/600/600/earbuds,charging,case', 'https://loremflickr.com/600/600/person,wearing,earbuds'],
    rating: 4.5,
    reviewsCount: 8900,
    stock: 200,
    specs: { 'Connectivity': 'Bluetooth 5.2', 'Battery Life': '30 hours', 'Features': 'Active Noise Cancellation' },
  },
   {
    id: 'prod10',
    name: 'Ultra HD 4K Smart TV',
    description: 'Immersive 55-inch 4K TV with Dolby Vision and Atmos. Access all your favorite streaming apps with the built-in smart platform.',
    price: 499.99,
    mrp: 699.99,
    category: 'Electronics',
    brand: 'Visionary',
    images: ['https://loremflickr.com/600/600/4K,smart,tv', 'https://loremflickr.com/600/600/living,room,with,tv', 'https://loremflickr.com/600/600/television,remote,control'],
    rating: 4.7,
    reviewsCount: 3421,
    stock: 80,
    specs: { 'Screen Size': '55 inches', 'Resolution': '4K UHD', 'HDR': 'Dolby Vision', 'Sound': 'Dolby Atmos' },
  },
  // Fashion
  {
    id: 'prod3',
    name: 'Men\'s Urban Explorer Jacket',
    description: 'A stylish and durable waterproof jacket, perfect for city life and outdoor adventures. Made from recycled materials.',
    price: 89.99,
    mrp: 119.99,
    category: 'Fashion',
    brand: 'Urban Threads',
    images: ['https://loremflickr.com/600/600/man,wearing,jacket,city', 'https://loremflickr.com/600/600/dark,waterproof,jacket', 'https://loremflickr.com/600/600/jacket,zipper,detail'],
    rating: 4.6,
    reviewsCount: 450,
    stock: 150,
    specs: { 'Material': 'Recycled Polyester', 'Fit': 'Regular', 'Feature': 'Waterproof' },
  },
  {
    id: 'prod4',
    name: 'Women\'s Classic Leather Tote',
    description: 'Elegant and spacious tote bag made from genuine leather. Features multiple compartments to keep you organized.',
    price: 159.99,
    mrp: 229.99,
    category: 'Fashion',
    brand: 'Lux & Co.',
    images: ['https://loremflickr.com/600/600/brown,leather,tote', 'https://loremflickr.com/600/600/woman,with,handbag', 'https://loremflickr.com/600/600/tote,bag,details'],
    rating: 4.9,
    reviewsCount: 820,
    stock: 75,
    specs: { 'Material': 'Genuine Leather', 'Dimensions': '15" x 11" x 5"', 'Color': 'Tan' },
  },
  // Home & Kitchen
  {
    id: 'prod5',
    name: 'Pro-Blend 1000W Blender',
    description: 'Powerful blender for smoothies, soups, and more. Comes with three preset programs and a 1.5L glass jar.',
    price: 79.99,
    mrp: 99.99,
    category: 'Home & Kitchen',
    brand: 'KitchenMaster',
    images: ['https://loremflickr.com/600/600/powerful,blender', 'https://loremflickr.com/600/600/making,green,smoothie', 'https://loremflickr.com/600/600/blender,on,counter'],
    rating: 4.7,
    reviewsCount: 2100,
    stock: 120,
    specs: { 'Power': '1000W', 'Capacity': '1.5L', 'Material': 'Glass Jar, Stainless Steel Blades' },
  },
   // Books
  {
    id: 'prod6',
    name: 'The Midnight Library',
    description: 'A novel by Matt Haig, a dazzling novel about all the choices that go into a life well lived.',
    price: 15.99,
    mrp: 26.00,
    category: 'Books',
    brand: 'Penguin Books',
    images: ['https://loremflickr.com/600/600/fantasy,book,cover', 'https://loremflickr.com/600/600/stack,of,books', 'https://loremflickr.com/600/600/reading,a,novel'],
    rating: 4.8,
    reviewsCount: 55432,
    stock: 500,
    specs: { 'Author': 'Matt Haig', 'Genre': 'Fantasy Fiction', 'Pages': '304' },
  },
  // Beauty
  {
    id: 'prod7',
    name: 'Hydra-Boost Face Serum',
    description: 'A lightweight, hydrating serum with hyaluronic acid and vitamin C to brighten and plump your skin.',
    price: 29.99,
    mrp: 39.99,
    category: 'Beauty',
    brand: 'Glow Up',
    images: ['https://loremflickr.com/600/600/skincare,serum,dropper', 'https://loremflickr.com/600/600/serum,bottle,product,shot', 'https://loremflickr.com/600/600/woman,applying,serum'],
    rating: 4.9,
    reviewsCount: 3200,
    stock: 300,
    specs: { 'Key Ingredients': 'Hyaluronic Acid, Vitamin C', 'Volume': '30ml', 'Skin Type': 'All' },
  },
  // Groceries
  {
    id: 'prod8',
    name: 'Organic Arabica Coffee Beans',
    description: 'Fair-trade, single-origin whole coffee beans with notes of chocolate and citrus. Medium roast.',
    price: 12.99,
    mrp: 15.99,
    category: 'Groceries',
    brand: 'The Daily Grind',
    images: ['https://loremflickr.com/600/600/bag,of,coffee,beans', 'https://loremflickr.com/600/600/roasted,arabica,beans', 'https://loremflickr.com/600/600/cup,of,coffee'],
    rating: 4.8,
    reviewsCount: 1500,
    stock: 400,
    specs: { 'Weight': '12oz (340g)', 'Roast': 'Medium', 'Origin': 'Colombia' },
  },
  // Toys & Games
  {
    id: 'prod9',
    name: 'Constellation Explorer Build Kit',
    description: 'A 500-piece building set that creates a detailed model of a futuristic spaceship. For ages 10 and up.',
    price: 49.99,
    mrp: 59.99,
    category: 'Toys & Games',
    brand: 'BrickBuilders',
    images: ['https://loremflickr.com/600/600/building,block,spaceship', 'https://loremflickr.com/600/600/toy,rocket,build', 'https://loremflickr.com/600/600/building,blocks,set'],
    rating: 4.7,
    reviewsCount: 780,
    stock: 180,
    specs: { 'Pieces': '500', 'Recommended Age': '10+', 'Theme': 'Space' },
  },
];

export const mockUser: User = {
  id: 'user1',
  name: 'Alex Johnson',
  email: 'alex.j@example.com',
  addresses: [
    {
      id: 'addr1',
      name: 'Alex Johnson',
      street: '123 Main St',
      city: 'Anytown',
      state: 'CA',
      zip: '12345',
      phone: '555-123-4567',
      isDefault: true,
    },
    {
      id: 'addr2',
      name: 'Alex Johnson',
      street: '456 Oak Ave, Apt 7B',
      city: 'Someville',
      state: 'NY',
      zip: '54321',
      phone: '555-987-6543',
      isDefault: false,
    },
  ],
};

export const mockOrders: Order[] = [
  {
    id: 'order1',
    date: '2023-10-26T10:00:00Z',
    items: [
      { product: products[1], quantity: 1 },
      { product: products[4], quantity: 1 },
    ],
    total: 289.98,
    status: 'Delivered',
    shippingAddress: mockUser.addresses[0],
  },
  {
    id: 'order2',
    date: '2023-11-15T14:30:00Z',
    items: [
      { product: products[0], quantity: 1 },
    ],
    total: 1499.99,
    status: 'Shipped',
    shippingAddress: mockUser.addresses[0],
  },
  {
    id: 'order3',
    date: '2023-11-20T09:00:00Z',
    items: [
      { product: products[7], quantity: 2 },
      { product: products[6], quantity: 1 },
    ],
    total: 55.97,
    status: 'Processing',
    shippingAddress: mockUser.addresses[1],
  },
];

// Simulate API calls
export const getProducts = async (): Promise<Product[]> => {
  return new Promise(resolve => setTimeout(() => resolve(products), 500));
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(products.find(p => p.id === id)), 300));
};

export const getCategories = async (): Promise<Category[]> => {
    return new Promise(resolve => setTimeout(() => resolve(categories), 200));
}