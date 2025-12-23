import React from "react";

function Hero() {
  return (

    <section className="container-fluid " id="supportHero">


        <div className="p-5 " id="supportWrapper">
            <h4>Support Portal </h4>
            <a href="" >Track Tickets </a>
        </div>



        <div className=" row p-3 m-3  ">

            <div className="col-6 p-5" >
                <h1 className="fs-3"> Search for an answer or  browse help topics to create a ticket </h1>
                <br />
                <input placeholder="Eg. how do I activate F&O" /> <br />
                    <a href=" " style={{marginRight:"10px"}}>Track account opening </a>
                    <a href=" "  style={{marginRight:"10px"}}>Track segment activation </a>
                    <a href=" " style={{marginRight:"10px"}}>Intraday margins </a>
                    <a href=" " style={{marginRight:"10px"}}>Learn how to create a ticket </a>

            </div>


            <div className="col-6 p-5 " >
                <h1 className="fs-3">Featured </h1>
                <ol>
                    <li style={{marginBottom:"10px"}}>  <a href=" "> Current takeover and dilisting  </a></li>
                    <li><a href=" " >Latest intraday levarage - MIS & CO </a> </li>
                </ol>
               
                
            </div>
            
       
           
        </div>



    </section>


  );
}


export default Hero;
