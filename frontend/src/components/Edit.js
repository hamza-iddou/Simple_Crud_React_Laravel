import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `http://127.0.0.1:8000/api/products/${id}`,
      );
      const { title, descreption } = data.product;
      setTitle(title);
      setDescription(descreption);
    } catch (error) {
      console.log(error.response?.data?.errors);
    } finally {
      setLoading(false);
    }
  };

  const changeHandler = (e) => {
    setImage(e.target.files[0]);
  };

  const updateProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("_method", "PATCH");
    formData.append("title", title);
    formData.append("descreption", description);

    if (image !== null) {
      formData.append("image", image);
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        `http://127.0.0.1:8000/api/products/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      console.log(data.message);
      navigate("/");
    } catch (error) {
      if (error.response && error.response.status === 422) {
        console.log("Validation errors:", error.response.data.errors);

        alert(
          "Please check your input: " +
            JSON.stringify(error.response.data.errors),
        );
      } else {
        console.log(error.response?.data?.message || "An error occurred");
        alert(error.response?.data?.message || "Failed to update product");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-12 col-md-12">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title">Edit Form</h3>
              <hr />
              <form onSubmit={updateProduct}>
                <div className="mb-3">
                  <label>Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="mb-3">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    placeholder="Enter Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="3"
                    disabled={loading}
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label>Image (leave empty to keep current image)</label>
                  <input
                    type="file"
                    className="form-control"
                    onChange={changeHandler}
                    disabled={loading}
                  />
                  {image && (
                    <small className="text-muted">
                      Selected file: {image.name}
                    </small>
                  )}
                </div>

                <div className="mb-3">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Updating..." : "Update"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/")}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit;
