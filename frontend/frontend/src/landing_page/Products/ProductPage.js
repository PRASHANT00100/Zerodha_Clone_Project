import React from "react";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import Hero from "./Hero";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        imageUrl="media/image/kite.png"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore="" />
      <RightSection
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        imageUrl="media/image/console.png"  
        learnMore="" />
      
      <LeftSection
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        imageUrl="media/image/coin.png"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore="" />

      <RightSection
        productName="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        imageUrl="media/image/kiteconnect.png"  
        learnMore="" />

      <LeftSection
        productName="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        imageUrl="media/image/varsity.png"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore="" />
        <h4 className="text-muted mt-5 text-center mb-5">Want to know more about our technology stack? Check out the Zerodha.tech blog.</h4>

      <Universe />
    </>
  );
}

export default ProductPage;
