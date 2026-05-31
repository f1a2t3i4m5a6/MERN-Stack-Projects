import { useState } from 'react'

//my data
const products = [
  { id: 1, name: "Pizza", category: "Fast food", price: 3000,  },
  { id: 2, name: "Sweets", category: "Dessert", price: 1500,  },
  { id: 3, name: "Cold drinks", category: "Drinks", price: 150,  },
{ id: 4, name: "Zinger burger", category: "Fast food", price: 800,  },
  { id: 5, name: "Kheer", category: "Dessert", price: 350,  },
  { id: 6, name: "Fruits juices", category: "Drinks", price: 200, },
  { id: 7, name: "Pasta", category: "Fast food", price: 300,  },
  { id: 8, name: "Ras malai", category: "Dessert", price: 400,  }
]



function App() {
  const [selectedCategory, setSelectedCategory] = useState("Complete items")
  const [maxPrice, setMaxPrice] = useState(3000)

  const categories = ["Complete items", ...new Set(products.map(p => p.category))]

  const filteredProducts = products.filter(product => {
    const matchCategory = selectedCategory === "Complete items" || product.category === selectedCategory
    const matchPrice = product.price <= maxPrice
    return matchCategory && matchPrice
  })

  return (
    <div>
      <h1>Product Listing Project</h1>

      <div>
        <h3><b>We warmly welcome you to our website</b></h3>
        
        <div>
          <label>Category: </label>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Max Price: {maxPrice}</label>
          <br />
          <input 
            type="range" 
            min="0" 
            max="3000" 
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </div>

      <p>We are presenting {filteredProducts.length} products for you</p>

      <div>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} style={{border: "1px solid black", margin: "10px", padding: "10px"}}>
              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p>Price: Only Rs:{product.price}</p>
              <button>Add to Cart</button>
            </div>
          ))
        ) : (
          <p>No products found. Try adjusting filters.</p>
        )}
      </div>
    </div>
  )
}

export default App