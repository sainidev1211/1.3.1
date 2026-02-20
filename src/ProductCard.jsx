// This component receives data via props
function ProductCard(props) {
  return (
    // Simple container with basic styling
    <div style={{ 
      border: "1px solid #ddd", 
      padding: "20px", 
      margin: "10px", 
      borderRadius: "8px",
      maxWidth: "300px" 
    }}>
      {/* Displaying the product name */}
      <h3>{props.name}</h3>
      
      {/* Displaying the product price */}
      <p>Price: {props.price}</p>
    </div>
  );
}

export default ProductCard;
