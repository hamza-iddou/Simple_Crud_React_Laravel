import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const List = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("http://127.0.0.1:8000/api/products");
      setProducts(data);
    } catch (error) {
      console.log(error.response?.data?.errors);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const { data } = await axios.delete(`http://127.0.0.1:8000/api/products/${id}`);
        console.log(data.message);
        fetchProducts();
      } catch (error) {
        console.log(error.response?.data?.errors);
      }
    }
  };

  return (
    <div className="container">
      <Link className="btn btn-primary mt-2" to="/product/create">
        Create
      </Link>
      <div className="row">
        <div className="col-12">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Description</th>
                <th scope="col">Image</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, key) => (
                <tr key={product.id || key}>
                  <td>{product.title}</td>
                  <td>{product.descreption}</td>
                  <td>
                    <img
                      width="100"
                      src={`http://127.0.0.1:8000/storage/product/image/${product.image}`} 
                      alt={product.title}
                    />
                  </td>
                  <td>
                    <Link 
                      className="btn btn-primary me-2"
                      to={`/product/edit/${product.id}`}
                    >
                      Edit 
                    </Link>

                    <button
                      className="btn btn-danger"
                      onClick={() => deleteProduct(product.id)}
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
  );
};

export default List;