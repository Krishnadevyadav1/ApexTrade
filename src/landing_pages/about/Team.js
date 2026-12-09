import React from "react";

function Team()
{
    return (
       <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <h2 className="fs-4 text-center">People</h2>
            </div>

            <div className="row p-5 mt-5  text-muted">
               <div className="col-6 ">
                <img style={{borderRadius:"100%" ,width:"60%"}} src="media/images/nithin-kamath.jpg" alt="team" className="img-fluid"/>
               </div>
               <div className="col-6 p-5">
                <p>
                    Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.

He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).

Playing basketball is his zen.

Connect on Homepage / TradingQnA / Twitter
                </p>
               

               </div>
            </div>


        </div>
    );
}

export default Team;