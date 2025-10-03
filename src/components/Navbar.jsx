import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  let searchInput = useRef();
  let navigate = useNavigate();
  let handleSearch = () => {
    // alert(searchInput.current.value);
    navigate('/searchResult/'+searchInput.current.value);
    
  };
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  to={"/fetchAllProducts"}
                  className="btn btn-outline-primary"
                >
                  Fetch Products
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/fetchAllUsers"} className="btn btn-outline-primary">
                  Fetch Users
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/deleteProduct"} className="btn btn-outline-primary">
                  DeleteProduct
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/saveProduct"} className="btn btn-outline-primary">
                  SaveProduct
                </Link>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
                ref={searchInput}
              />
              <button className="btn btn-outline-primary" type="submit" onClick={handleSearch}>
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
