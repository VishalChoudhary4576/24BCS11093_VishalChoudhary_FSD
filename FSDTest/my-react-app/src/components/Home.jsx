import Restaurant from "./Restaurant";

function Home({ addToCart }) {
  return (
    <div>
      <Restaurant addToCart={addToCart} />
    </div>
  );
}

export default Home;