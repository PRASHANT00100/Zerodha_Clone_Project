import React from "react";

function Hero() {
  return (
    <div className="container mb-5 border-bottom  ">
      <div className="text-center mt-5 p-3 ">
        <h2>Zerodha Products</h2>
        <h3 className="fs-4 text-muted mt-3">
          Sleek, modern, and intuitive trading platforms
        </h3>
        <p className="mt-3 mb-5">
          Check out our{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            investment offerings <i class="fa-solid fa-arrow-right"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
