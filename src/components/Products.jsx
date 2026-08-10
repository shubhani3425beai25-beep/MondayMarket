import products from './data';


function Products() {
  return (
    <div>
      <section className="product-section">
        <h2>Products</h2>

        <div className="products">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <h3>{product.name}</h3>

              <p className="price">Rs.{product.price}</p>

              <p className="category">{product.category}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Products;