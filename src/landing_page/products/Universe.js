import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row  text-center">
        <h1>The Investo Universe</h1>
        <p className="mt-3">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3  mt-5 ">
          <img src="media/images/smallcaseLogo.png" />

          <p className=" text-muted mt-3 ">
            Thematic investing platform 
          </p>
        </div>

        <div className="col-4 p-3 mt-5  ">
          <img src="media/images/streakLogo.png" style={{width:"40%"}} />

          <p className=" text-muted mt-3"> Algo & Strategy platform </p>
        </div>

        <div className="col-4 p-3 mt-5  ">
          <img src="media/images/sensibullLogo.svg" style={{width:"60%"}} />

          <p className=" text-muted mt-4">Options Trading Platform </p>
        </div>




        <div className="col-4 p-3 mt-5  ">
          <img src="media/images/zerodhaFundhouse.png" style={{width:"65%"}} />

          <p className=" text-muted mt-4">Asset Management </p>
        </div>

        <div className="col-4 p-3 mt-5  ">
          <img src="media/images/goldenpiLogo.png" style={{width:"45%"}} />

          <p className=" text-muted mt-4">Bonds Trading Platform </p>
        </div>

        <div className="col-4 p-3 mt-5  ">
          <img src="media/images/dittoLogo.png" style={{width:"35%"}} />

          <p className=" text-muted mt-4">Insurance  </p>
        </div>



        <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%" ,margin:"0 auto "}}>Sign up for free</button>

        

      </div>
    </div>
  );
}

export default Universe;
