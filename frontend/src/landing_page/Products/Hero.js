import React from "react";

function Hero() {
  return (
    <div className="conatiner mt-5 ">
      <div className="text-center p-3">
        <h1>Zerodha Products</h1>
        <h3 className="fs-4 text-muted mt-3">
          Sleek, modern, and intuitive trading platforms
        </h3>
        <p className="mt-3">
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
