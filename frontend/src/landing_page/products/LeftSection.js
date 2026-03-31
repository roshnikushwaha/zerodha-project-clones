export default function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row">
        <div className="col p-5">
          <img src={imageURL} />
        </div>
        <div className="col p-5 mt-5">
          <h1 className="fs-4">{productName}</h1>
          <p style={{lineHeight:"2"}}>{productDescription}</p>
          <div className="mb-3">
            <a href={tryDemo} style={{textDecoration:'none'}}>
              Try demo <i class="fa-solid fa-arrow-right-long"></i>
            </a>
            <a href={learnMore} style={{ marginLeft: "80px",textDecoration:'none' }}>
              Learn more <i class="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>

          <div>
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                style={{ marginLeft: "50px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
