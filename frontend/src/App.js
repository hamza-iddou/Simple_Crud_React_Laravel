import * as React from "react";
import "bootstrap/dist/css/bootstrap.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Edit from "./components/Edit";
import Create from "./components/Create";
import List from "./components/List";

function App() {
  return (
    <Router>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <Link to={"/"} className="navbar-brand" />
          Products
          <Link />
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav">
              <li class="nav-item">
                <Link to={"/product/create"} className="navbar-brand" />
                Create
                <Link />
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/product/create" element={<Create/>}></Route>
        <Route path="/product/edit/:id" element={<Edit/>}></Route>
        <Route path="/" element={<List/>}></Route>
      </Routes>
    </Router>
  );
}

export default App;
