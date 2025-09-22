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
      <RightSection />
      <LeftSection
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        imageUrl="media/image/coin.png"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore="" />
      <RightSection />
      <LeftSection
        productName="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        imageUrl="media/image/varsity.png"
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore="" />
      <RightSection />
      <Universe />
    </>
  );
}

export default ProductPage;
