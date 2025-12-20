const Products = () => {
  const products = [
    { id: 1, name: "Laptop Dell", price: 1500 },
    { id: 2, name: "MacBook Pro", price: 2200 },
    { id: 3, name: "iPhone 15", price: 1200 },
    { id: 4, name: "Samsung S24", price: 1100 },
    { id: 5, name: "Tai nghe Sony", price: 300 },
  ];

  return (
    <div className="card">
      <h2>Quản lý sản phẩm</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên sản phẩm</th>
            <th>Giá</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>${p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
