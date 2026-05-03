import React from "react";

const Award = () => {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5">
          <img src="/media/image/largestBroker.svg" />
        </div>
        <div className="col-6 p-5 mt-3">
          <h1>Largest Stock Broker in India </h1>
          <p className="mb-5">
            2+ zerodha clients contribute to over 15% of all retail order
            volumes in india daily by trading and investing in :
          </p>
          <div className="row">
            <div className="col-6 ">
              <ul>
                <li>
                  <p>Features and options</p>
                </li>
                <li>
                  <p>commadity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>
                  {" "}
                  <p>stocks & IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>bonds & Govt. Securities</p>
                </li>
              </ul>
            </div>
            <img src="media/image/pressLogos.png" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Award;
