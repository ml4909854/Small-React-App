function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />

      <div className="card-body">
        <h3>{product.title.slice(0, 40)}</h3>

        <p className="price">${product.price}</p>

        <p className="category">{product.category}</p>

        <button className="btn">Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;