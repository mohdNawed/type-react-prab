import React from "react";

const Stats = () => {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-6 p-5">
          <h1 className="fs-2">Trust with Confidence</h1>
          <div>
            <h2 className="fs-5">Customer-fisrt always</h2>
            <p className="text-muted">
              That's why 1.3+ crore customer trust zerodha with 3.5+ lakh crores
              worth of equity investment
            </p>
          </div>
          <div>
            <h2 className="fs-5">No spam gimmicks</h2>
            <p className="text-muted">
              That's why 1.3+ crore customer trust zerodha with 3.5+ lakh crores
              worth of equity investment
            </p>
          </div>
          <div>
            <h2 className="fs-5">The zerodha universe</h2>
            <p className="text-muted">
              That's why 1.3+ crore customer trust zerodha with 3.5+ lakh crores
              worth of equity investment
            </p>
          </div>
          <div>
            <h2 className="fs-5">Do better with</h2>
            <p className="text-muted">
              That's why 1.3+ crore customer trust zerodha with 3.5+ lakh crores
              worth of equity investment
            </p>
          </div>
        </div>
        <div className="col-6 p-5">
          <img src="media/image/ecosystem.png" style={{ width: "100%" }} />
          <div>
            <a href="#" style={{ textDecoration: "none" }}>
              {" "}
              explore our products <i class="fa-solid fa-arrow-right-long"></i>
            </a>
            <a href="#" style={{ textDecoration: "none" }}>
              try kite demo <i class="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
