import styles from "./page.module.css";
import DeleteButton from "./DeleteButton";
import EditButton from "./EditButton";

async function ProductList() {
  const loading = false;
  const getProducts = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/products");
      const data = await res.json();
      console.log(data);
      return data.result;
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const products = await getProducts();

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Product List</h2>

      {loading ? (
        <p className={styles.loading}>Loading products...</p>
      ) : products.length === 0 ? (
        <p className={styles.empty}>No products found </p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price (₹)</th>
              <th>Color</th>
              <th>Company</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.name}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.color}</td>
                <td>{item.company}</td>
                <td>
                  <div style={{ display: "flex", gap: 5 }}>
                    <div>
                      <EditButton ItemId={item._id} />
                    </div>
                    <div>
                      <DeleteButton ItemId={item._id} />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProductList;
