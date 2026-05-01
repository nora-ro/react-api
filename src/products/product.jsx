import React from "react";

export default function Product(props) {
  return (
    <div className="product">
      <div className="img-container">
        <img src={`assets/${props.name}.jpg`} alt={props.name} />
     </div>  
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      
      <button className="add-to-cart" onClick={props.onAddToCart}>
        Add to Cart
      </button>
   
      <button className="delete-from-cart" onClick={props.onDelete}>
        Delete
      </button>
    </div>
  );
}
