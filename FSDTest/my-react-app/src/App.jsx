import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import UserContext from "./context/UserContext";

function App() {
  const user = {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    location: "Chandigarh",
  };

  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  useEffect(() => {
    console.log(`Cart updated. Total items: ${cartCount}`);
  }, [cartCount]);

  return (
    <UserContext.Provider value={user}>
      <div className="container">
        <Navbar cartCount={cartCount} />
        <Home addToCart={addToCart} />
      </div>
    </UserContext.Provider>
  );
}

export default App;