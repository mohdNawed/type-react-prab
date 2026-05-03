import React from "react";

const Hero = () => {
  return (
    <>
      <div className="container p-5">
        <div className="row text-center">
          <img src="media/image/homeHero.png" className="mb-5" />
          <h1 className="mt-5">Invest in everything</h1>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
          <button
            className="p-3 btn fs-5 btn-primary"
            style={{ width: "25%", margin: "0 auto" }}
          >
            Sign Up For Free
          </button>
        </div>
      </div>
    </>
  );
};

export default Hero;
