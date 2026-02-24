import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const List = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    await axios.get("http://127.0.0.1:8000/api/products").then(({ data }) => {
      setProducts(data);
    });
  };

  const deleteProduct = async (id) => {
    await axios
      .delete("http://127.0.0.1:8000/api/products" + id)
      .then(({ data }) => {
        console.log(data.message);
        fetchProduct();
      })
      .catch(({ response: { data } }) => {
        console.log(data.errors);
      });
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <Link className="btn btn-danger" to={"/product/create"}>
            Delete
          </Link>
          <div className="col-12">
            <table class="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Title</th>
                  <th scope="col">Image</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, key) => (
                  <tr key={key}>
                    <td>{product.title}</td>
                    <td>{product.description}</td>
                    <td>
                      <img
                        width="100"
                        src={`http://127.0.0.1:8000/api/product/image${product.image}`}
                      />
                    </td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => {
                          deleteProduct(product.id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
