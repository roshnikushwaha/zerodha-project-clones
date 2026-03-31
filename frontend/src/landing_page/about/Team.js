export default function Team() {
  return (
    <div className="container">
      <div className="row">
        <h1 className="text-center fs-3">People</h1>
      </div>
      <div className="row" style={{ lineHeight: "2rem" }}>
        <div className="col text-center">
          <img
            src="media/images/nithinkamath.jpg"
            alt="nithinkamath"
            style={{ borderRadius: "100%", width: "60%" }}
          />
          <h4 className="fs-5 text-muted mt-4">Nithin Kamath</h4>
          <h6 className="text-muted mt-4">Founder,CEO</h6>
        </div>
        <div className="col p-5">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <a href="" style={{ textDecoration: "none" }}>
              Homepage
            </a>{" "}
            /{" "}
            <a href="" style={{ textDecoration: "none" }}>
              TradingQnA
            </a>{" "}
            /
            <a href="" style={{ textDecoration: "none" }}>
              Twitter
            </a>{" "}
          </p>
        </div>
      </div>
    </div>
  );
}
