import React from "react";

function LeftSection({
  productName,
  productDescription,
  imageUrl,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5 ">
      <div className="row">
        <div className="col-6">
          <img src={imageUrl} />
        </div>
        <div className="col-6 p-5 mt-5">
          <h2>{productName}</h2>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo} style={{ textDecoration: "none" }}> Try Demo <i class="fa-solid fa-arrow-right"></i></a>
            <a href={learnMore} style={{marginLeft:'50px' ,textDecoration: "none"}}> Learn More <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media/image/googlePlayBadge.svg" />
            </a>
            <a href={appStore} style={{marginLeft:'50px'}}>
              <img src="media/image/appstoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
