import './App.css'

function App() {
  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1>Delicious Eats</h1>
        <p>Your favorite meals delivered fast & fresh!</p>
      </header>

      <section className="landing-hero">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" alt="Delicious Food" className="hero-img" />
        <div className="hero-content">
          <h2>Order Tasty Food in Seconds</h2>
          <p>Browse our menu, add to cart, and enjoy super fast delivery at your doorstep.</p>
          <button className="cta-btn">See Menu</button>
        </div>
      </section>

      <section className="landing-menu-preview">
        <h3>Popular Choices</h3>
        <div className="menu-preview-list">
          <div className="menu-card">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80" alt="Burger" />
            <p>Burgers</p>
          </div>
          <div className="menu-card">
            <img src="https://images.unsplash.com/photo-1523987355523-c7b5b0723c6b?auto=format&fit=crop&w=400&q=80" alt="Pizza" />
            <p>Pizza</p>
          </div>
          <div className="menu-card">
            <img src="https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80" alt="Salad" />
            <p>Salads</p>
          </div>
        </div>
      </section>
      <footer className="landing-footer">
        <p>© {new Date().getFullYear()} Delicious Eats. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
