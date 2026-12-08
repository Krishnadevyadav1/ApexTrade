import React from "react";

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
                            <a class="nav-link" href="#">Signup</a>
                        </li>
                        <li class="nav-item ">
                            <a class="nav-link " href="#">About</a>
                        </li>

                        <li class="nav-item">
                            <a class="nav-link" href="#">Products</a>
                        </li>

                         <li class="nav-item">
                            <a class="nav-link" href="#">Pricing</a>
                        </li>

                         <li class="nav-item">
                            <a class="nav-link" href="#">Support</a>
                        </li>

  
                    </ul>
                </div>
                </div>

            
        </nav>


    );
}

export default Navbar;