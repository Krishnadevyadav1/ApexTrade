import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
    return (


        <nav class="navbar navbar-expand-lg navbar-light bg-light" style={{ backgroundColor: "#fff", border: "1px solid #e3e3e3", boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)" }}>
           
           <div className="container mx-5">   
            <img src="media/images/logo.svg" alt="Logo" style={{ width: "100px", height: "auto" }} />
        </div>
       
             <div className="container ">   
                <div class="collapse navbar-collapse" id="navbarSupportedContent" >
                    <ul class="navbar-nav mr-auto ">
                        <li class="nav-item">
                            <Link class="nav-link" to="/signup">Signup</Link>
                        </li>
                        <li class="nav-item ">
                            <Link class="nav-link " to="/about">About</Link>
                        </li>

                        <li class="nav-item">
                            <Link class="nav-link" to="/product">Products</Link>
                        </li>

                         <li class="nav-item">
                            <Link class="nav-link" to="/pricing">Pricing</Link>
                        </li>

                         <li class="nav-item">
                            <Link class="nav-link" to="/support">Support</Link>
                        </li>

  
                    </ul>
                </div>
                </div>

            
        </nav>


    );
}

export default Navbar;