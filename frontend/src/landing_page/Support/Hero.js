import React from "react";

function Hero() {
  return (
    <section className="container-fluid " id="supportHero">
      <div className="p-5 " id="supportWraper">
        <h4>Support Portal</h4>
        <a href="">Track Tickets</a>
      </div>
      <div className="row p-5">
      <div className="col-6 p-5 ">
        <h1 className="fs-3">Search for an answer or browser help topics to create a ticket </h1>
        <input placeholder="Ex. how do i activate f&o"/><br/>
        <a href="">Track opning account</a>
        <a href="">Track segment activation</a>
        <a href="">Intrady margins</a>
        <a href="">Kits users manual</a>
      </div>
      <div className="col-6 p-5 ">
        <h1 className="fs-3">Features</h1>
        <ol>
            <li><a href="">Current takeovers and delisting - january 2024</a></li>
            <li><a href="">Latest Intrady leverages - MIS & CO</a></li>
        </ol>
      </div>
      </div>
    </section>
  );
}

export default Hero;
