import ProductCard from "./ProductCard";

// Main App component
function App() {
  return (
    // Main container
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>My Product Store</h1>

      {/* Rendering ProductCard with different data */}
      <ProductCard name="Apple MacBook Air" price="$999" />
      <ProductCard name="Samsung Galaxy S23" price="$799" />
      <ProductCard name="Sony Headphones" price="$199" />
    </div>
  );
}

export default App;
