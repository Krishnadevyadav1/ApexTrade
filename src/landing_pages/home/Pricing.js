import React from "react";

function Pricing() {
  return (
    <div className="container my-5 py-4 ">
      <div className="row align-items-center">
        
        
        <div className="col-md-4 mb-4 mb-md-0">
          <h2 className="mb-3">Unbeatable pricing</h2>
          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="#pricing" style={{ textDecoration: "none" }}>
            See pricing →
          </a>
        </div>

        
        <div className="col-md-8">
          <div className="row">
            
            
            <div className="col-4 d-flex align-items-center">
              <img
                src="media/images/pricing-eq.svg"
                alt="₹0"
                style={{ width: "130px", height: "auto" }}
              />
              <p className="text-muted text-nowrap" style={{ fontSize: "12px", lineHeight: "1.3",marginTop:"30px" }}>
                Free account <br /> opening
              </p>
            </div>

           
            <div className="col-4 d-flex align-items-center">
              <img
                src="media/images/pricing-eq.svg"
                alt="₹0"
                style={{ width: "130px", height: "auto" }}
              />
              <p className="text-muted text-nowrap" style={{ fontSize: "12px", lineHeight: "1.3",marginTop:"30px" }}>
                Free equity delivery <br /> and direct mutual funds
              </p>
            </div>

          
            <div className="col-4 d-flex align-items-center ">
              <img
                src="media/images/other-trades.svg"
                alt="₹20"
                style={{ width: "130px", height: "auto" }}
              />
              <p className="text-muted text-nowrap" style={{ fontSize: "12px", lineHeight: "1.3" ,marginTop:"30px"}}>
                Intraday and <br /> F&O
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;
