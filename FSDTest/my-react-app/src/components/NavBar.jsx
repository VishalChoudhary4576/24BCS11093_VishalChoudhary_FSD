function Navbar({ cartCount }) {
  return (
    <div className="navbar">
      <h1>QUICK BITE - ORDER YOUR FOOD</h1>

      <h3>Welcome, Rahul Sharma</h3>

      <h3>
        Cart: {cartCount} item{cartCount !== 1 ? "s" : ""}
      </h3>
    </div>
  );
}

export default Navbar;