import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

const Menu = ({ addToCart, cart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock API call - in a real app, this would be an actual API endpoint
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: "Hot Americano",
        description: "Strong espresso with hot water for a bold flavor.",
        price: 2.99,
        category: "hot",
        image: "/src/assets/hotAmericano_2025-10-23_18-10-42.jpg"
      },
      {
        id: 2,
        name: "Hot Latte",
        description: "Smooth espresso with steamed milk and foam.",
        price: 3.49,
        category: "hot",
        image: "/src/assets/hotlatte_2025-10-23_18-10-43.jpg"
      },
      {
        id: 3,
        name: "Cappuccino",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "/src/assets/unnamed (1).jpg"
      },
      {
        id: 4,
        name: "Caffe Misto",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "/src/assets/unnamed (3).jpg"
      },
      {
        id: 5,
        name: "Hot Matcha",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "/src/assets/unnamed (4).jpg"
      },
      {
        id: 6,
        name: "White Chocolate Mocha",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "/src/assets/white chocalate mocha_2025-10-23_18-11-24.jpg"
      },
      {
        id: 7,
        name: "Hot Chocolate",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "/src/assets/unnamed (6).jpg"
      },
      {
        id: 8,
        name: "Caramel Macchiato",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "/src/assets/unnamed (5).jpg"
      },
      {
        id: 9,
        name: "Espresso Macchiato",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "/src/assets/jj.jpg"
      },
      {
        id: 10,
        name: "Ice Latte",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "/src/assets/icedlatte_2025-10-23_18-10-45.jpg"
      },
      {
        id: 11,
        name: "Cream Protein",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "/src/assets/Cream Protein_2025-10-23_18-10-42.jpg"
      },
      {
        id: 12,
        name: "Raspberry Cream",
        description: "Espresso, chocolate, and milk served over ice.",
        price: 4.25,
        category: "iced",
        image: "/src/assets/aa.jpg"
      },
      {
        id: 13,
        name: "Matcha Latte",
        description: "Slow-steeped coffee served cold and smooth.",
        price: 3.75,
        category: "iced",
        image: "/src/assets/bb.jpg"
      },
      {
        id: 14,
        name: "Vanilla Sweet Cream",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "/src/assets/aaa.jpg"
      },
      {
        id: 15,
        name: "Brown Sugar",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "/src/assets/Brown Sugar_2025-10-23_18-10-32.jpg"
      },
      {
        id: 16,
        name: "Ice Chocolate",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "/src/assets/Ice Chocolate_2025-10-23_18-10-44.jpg"
      },
      {
        id: 17,
        name: "Caramel Macchiato",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "/src/assets/Caramel Macchiato_2025-10-23_18-10-44.jpg"
      },
      {
        id: 18,
        name: "Pecan Crunch Oatmilk Latte",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "/src/assets/aaaa.jpg"
      },
      {
      id: 19,
      name: "Mango Juice",
      description: "Fresh mango blended into a sweet tropical drink.",
      price: 2.5,
      category: "fruit",
      image: "/src/assets/Mango Juice_2025-10-23_18-10-44.jpg"
    },
    {
      id: 20,
      name: "Orange Juice",
      description: "Freshly squeezed orange juice full of vitamin C.",
      price: 2.25,
      category: "fruit",
      image: "/src/assets/unnamed (7).jpg"
    },
    {
      id: 21,
      name: "Strawberry Juice",
      description: "Refreshing strawberry juice made from fresh berries.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Strawberry Juice_2025-10-23_18-11-23.jpg"
    },
    {
      id: 22,
      name: "Apple Juice",
      description: "Fresh apple juice made from crisp apples.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Apple Juice_2025-10-23_18-10-26.jpg"
    },
    {
      id: 23,
      name: "Grape Juice",
      description: "Rich grape juice made from fresh grapes.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Blueberry Juice_2025-10-23_18-10-43.jpg"
    },
    {
      id: 24,
      name: "Banana Juice",
      description: "Creamy banana juice blended to perfection.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Banana Juice_2025-10-23_18-10-27.jpg"
    },
    {
      id: 25,
      name: "Papaya Juice",
      description: "Smooth papaya juice made from tropical fruit.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Papaya Juice_2025-10-23_18-10-59.jpg"
    },
    {
      id: 26,
      name: "Watermelon Juice",
      description: "Refreshing watermelon juice made from fresh slices.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Watermelon Juice_2025-10-23_18-11-24.jpg"
    },
    {
      id: 27,
      name: "Pineapple Juice",
      description: "Sweet pineapple juice full of tropical flavor.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Pineapple Juice_2025-10-23_18-11-02.jpg"
    },
    {
      id: 28,
      name: "Kiwi Juice",
      description: "Tangy kiwi juice made from fresh green kiwis.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Kiwi Juice_2025-10-23_18-10-45.jpg"
    },
    {
      id: 29,
      name: "Blueberry Juice",
      description: "Rich blueberry juice made from fresh berries.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Grape Juice_2025-10-23_18-10-31.jpg"
    },
    {
      id: 30,
      name: "Avocado Juice",
      description: "Smooth avocado juice with a creamy texture.",
      price: 2.75,
      category: "fruit",
      image: "/src/assets/Avocado Juice_2025-10-23_18-10-27.jpg"
    }

      
      

    ];

    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'hot', name: 'Hot Drink' },
    { id: 'iced', name: 'Ice Drink' },
    { id: 'fruit', name: 'Fruit Juice' }
  ];

  const filterProducts = (category = selectedCategory, query = searchQuery) => {
    let filtered = products;

    if (category !== 'all') {
      filtered = filtered.filter(product => product.category === category);
    }

    if (query) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    filterProducts(category, searchQuery);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterProducts(selectedCategory, query);
  };

  const isInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 mt-10">Our Menu</h1>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <SearchBar products={products} onSearch={handleSearch} />
          
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
                  selectedCategory === category.id
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              inCart={isInCart(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;