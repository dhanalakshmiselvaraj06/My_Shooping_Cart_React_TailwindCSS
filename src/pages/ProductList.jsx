import React, { useState } from 'react';

const plantsData = [
  {
    category: 'Ferns',
    plants: [
      {
        id: 1,
        name: 'Boston Fern',
        price: 15,
        image: '/assets/boston.jpg',
      },
      {
        id: 2,
        name: 'Maidenhair Fern',
        price: 18,
        image: '/assets/maiten.jpg',
      },
    ],
  },
  {
    category: 'Succulents',
    plants: [
      {
        id: 3,
        name: 'Aloe Vera',
        price: 12,
        image: '/assets/aloe.jpg',
      },
      {
        id: 4,
        name: 'Jade Plant',
        price: 20,
        image: '/assets/jada.jpg',
      },
    ],
  },
  {
    category: 'Flowering Plants',
    plants: [
      {
        id: 5,
        name: 'Peace Lily',
        price: 25,
        image: '/assets/peacelily.jpg',
      },
      {
        id: 6,
        name: 'African Violet',
        price: 22,
        image: 'assets/african.jpg',
      },
    ],
  },
];

function ProductList({ cartCount, setCartCount, cartItems, setCartItems }) {
  // Track added plants to disable button
  const [addedPlants, setAddedPlants] = useState([]);

  function handleAddToCart(plant) {
    if (addedPlants.includes(plant.id)) return;

    const existingItem = cartItems.find(item => item.id === plant.id);
    let updatedCartItems;

    if (existingItem) {
      updatedCartItems = cartItems.map(item =>
        item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCartItems = [...cartItems, { ...plant, quantity: 1 }];
    }
    setCartItems(updatedCartItems);
    setCartCount(cartCount + 1);
    setAddedPlants([...addedPlants, plant.id]);
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Shop Our Plants</h2>
      {plantsData.map(category => (
        <div key={category.category} className="mb-10">
          <h3 className="text-2xl font-semibold mb-4">{category.category}</h3>
          <div className="flex flex-wrap gap-6">
            {category.plants.map(plant => (
              <div
                key={plant.id}
                className="border border-gray-300 rounded p-4 w-44 text-center shadow hover:shadow-lg transition"
              >
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="w-full h-32 object-cover rounded mb-3"
                />
                <h4 className="text-lg font-medium mb-1">{plant.name}</h4>
                <p className="text-green-700 font-semibold mb-3">${plant.price.toFixed(2)}</p>
                <button
                  onClick={() => handleAddToCart(plant)}
                  disabled={addedPlants.includes(plant.id)}
                  className={`w-full py-2 rounded text-white font-semibold transition ${
                    addedPlants.includes(plant.id)
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {addedPlants.includes(plant.id) ? 'Added' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
