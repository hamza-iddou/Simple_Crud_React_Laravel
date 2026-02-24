import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Create = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [descreption, setDescreption] = useState("");
  const [image, setImage] = useState("");

  const changeHandler = (e) => {
    setImage(e.target.files[0]);
  };

  const createProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", descreption);
    formData.append("image", image);

    await axios
      .post("http://127.0.0.1:8000/api/products", formData)
      .then(({ data }) => {
        console.log(data.message);
        navigate("/");
      })
      .catch(({ response }) => {
        if (response.status == 442) {
          console.log(response.data.errors);
        } else {
          console.log(response.data.message);
        }
      });
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-12 col-md-12">
          <div className="card">
            <div className="card-body">
              <h3 className="crad-title">Create Form</h3>
              <hr />
              <hr />
              <div className="">
                <form onSubmit={createProduct}>
                  <div className="mb-3">
                    <label>Title</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="Enter Title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label>Title</label>
                    <textarea
                      type="text"
                      class="form-control"
                      placeholder="Enter Descreption"
                      value={descreption}
                      onChange={(e) => setDescreption(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <label>Title</label>
                    <input
                      type="file"
                      class="form-control"
                      placeholder="Enter Title"
                      onChange={changeHandler}
                    />
                  </div>

                  <div className="mb-3">
                    <button type="submit" className="btn btn-primary">
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Create;
