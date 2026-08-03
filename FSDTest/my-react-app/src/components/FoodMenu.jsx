import UserInfo from "./UserInfo";

function FoodMenu({ addToCart }) {
  return (
    <div className="menu">
      <h2>FOOD MENU</h2>

      <div className="food-item">
        <span>Pizza ₹299</span>
        <button onClick={addToCart}>Add to Cart</button>
      </div>

      <div className="food-item">
        <span>Burger ₹149</span>
        <button onClick={addToCart}>Add to Cart</button>
      </div>

      <div className="food-item">
        <span>Pasta ₹199</span>
        <button onClick={addToCart}>Add to Cart</button>
      </div>

      <UserInfo />
    </div>
  );
}

export default FoodMenu;