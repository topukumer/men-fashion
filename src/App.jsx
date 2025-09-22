import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Description from "./Components/Description";
import Shop from "./Components/Shop";
import Footer from "./Components/Footer";
import About from "./Components/About";
import Contact from "./Components/Contact";

const App = () => {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  // Note name: handleAddToCart (singular) to match prop
  const handleAddToCart = (item) => {
    setCartCount(prev => prev + 1);
    setCartItems(prev => [...prev, item]);
  };

  return (
    <div>
      <Navbar cartAmount={cartCount} />
      <Hero />
      <Description />
      <Shop onAddToCart={handleAddToCart} />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
