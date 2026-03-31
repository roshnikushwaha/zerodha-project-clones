export default function RightSection({
  productName,
  productDescription,
  learnMore,
  imageURL,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col p-5 mt-5">
           <h1 className="fs-4">{productName}</h1>
          <p style={{lineHeight:"2"}}>{productDescription}</p>
          <a href={learnMore} style={{ textDecoration: "none" }}>
            Learn more <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
        <div className="col">
            <img src={imageURL} alt="" />
        </div>
      </div>
    </div>
  );
}
