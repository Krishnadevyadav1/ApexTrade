import React from "react";

function Education() {
    return (
        <div className="container  ">

            <div className="row">
                <div className="col-6 " style={{ transform: 'translateY(-28px)' }} >
                <img src="media/images/index-education.svg" alt="Education" />
                </div>

                <div className="col-6">
                <h2 className="mb-4 ">Free and open market education</h2>
                <p className="mb-4" >Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                <a href="#" className="mb-4" style={{textDecoration:"none"}}>Varsity<i class="fa-solid fa-arrow-right-long"></i> </a>
                <br></br>
                 <p className="mb-4 mt-4">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                <a href="#" className="mb-4" style={{textDecoration:"none"}}>TradingQ&A <i class="fa-solid fa-arrow-right-long"></i> </a>
                </div>

            </div>
        </div>
    );
}

export default Education;