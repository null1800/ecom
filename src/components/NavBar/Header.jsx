import React from "react";

// Updated import paths
import Carousel from "../../components/NavBar/Carousel";
import Button from "../../components/NavBar/Button";

const Header = () => {
  const handleShopNowClick = () => {
    // Implement the action for the "Shop Now" button (e.g., navigate to the shop page)
    alert("Redirecting to the shop page...");
  };

  return (
    <header className="relative">
      {/* Carousel Header */}
      <Carousel />
      
      {/* Shop Now Button */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <Button label="Shop Now" onClick={handleShopNowClick} />
      </div>
    </header>
  );
};

export default Header;
