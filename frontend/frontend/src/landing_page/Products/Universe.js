import React from "react";

function Universe() {
  return (
    <div className="container  mt-5 p-5">
      <div className="row text-center p-5">
        <h3>The Zerodha Universe</h3>
        <p className="mt-4">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 P-3  mt-5">
          <img src="media/image/smallcaseLogo.png" />
          <p className="text-small text-muted">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4 P-3  mt-5">
          <img src="media/image/streakLogo.png" style={{ width: "40%" }} />
          <p className="text-small text-muted">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-4 P-3 mt-5">
          <img src="media/image/dittoLogo.png" style={{ width: "35%" }} />
          <p className="text-small text-muted">
            Personalized advice on life and health insurance. No spam and no
            mis-selling. Sign up for free
          </p>
        </div>

        <div className="col-4 P-3 mt-5">
          <img
            src="media/image/zerodhaFundhouse.png"
            style={{ width: "50%" }}
          />
          <p className="text-small text-muted">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 P-3 mt-5">
          <img src="media/image/sensibullLogo.svg" style={{ width: "50%" }} />
          <p>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>

        <div className="col-4 P-3 mt-5">
          <img src="media/image/dittoLogo.png" style={{ width: "35%" }} />
          <p className="text-small text-muted">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
        <button
          className="btn btn-primary p-2 fs-5  mt-5"
          style={{ width: "20%", margin: "auto" }}
        >
          Signup now
        </button>
      </div>
    </div>
  );
}

export default Universe;
