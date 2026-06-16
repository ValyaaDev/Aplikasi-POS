import { useState } from "react";

import productsData from "../data/products";

function Admin() {

  const [products, setProducts] =
    useState(productsData);

  const [name, setName] = useState("");

  const [price, setPrice] = useState("");

  const [category, setCategory] =
    useState("");

  const addProduct = () => {

    const newProduct = {
      id: Date.now(),
      name,
      price,
      category,
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    };

    setProducts([...products, newProduct]);

    setName("");
    setPrice("");
    setCategory("");
  };

  const deleteProduct = (id) => {
    setProducts(
      products.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="admin-page">

      <h1>Admin Dashboard</h1>

      <div className="admin-form">

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        />

        <button onClick={addProduct}>
          Add Product
        </button>

      </div>

      <table>

        <thead>

          <tr>

            <th>Image</th>

            <th>Name</th>

            <th>Category</th>

            <th>Price</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {products.map((product) => (

            <tr key={product.id}>

              <td>
                <img
                  src={product.image}
                  alt={product.name}
                  width="80"
                />
              </td>

              <td>{product.name}</td>

              <td>{product.category}</td>

              <td>Rp {product.price}</td>

              <td>

                <button
                  onClick={() =>
                    deleteProduct(product.id)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Admin;