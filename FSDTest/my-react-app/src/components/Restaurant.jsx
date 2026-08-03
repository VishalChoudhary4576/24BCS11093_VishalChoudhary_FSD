import FoodMenu from "./FoodMenu";

function Restaurant({ addToCart }) {
  return (
    <div>
      <FoodMenu addToCart={addToCart} />
    </div>
  );
}

export default Restaurant;