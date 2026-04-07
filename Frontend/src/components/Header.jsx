import React from "react";
import { useNavigate } from "react-router-dom";

const Header = ({ text }) => {

        const navigate = useNavigate()

  return (
    <header className="w-full md:w-125 px-4 py-2.5 md:py-4 fixed top-0 left-0 md:left-1/2 md:-translate-x-1/2 z-50 bg-[#0C1014]">
      <svg
        onClick={() => {
          navigate(-1);
        }}
        className="-rotate-90 cursor-pointer"
        aria-label="Back"
        fill="white"
        height="24"
        role="img"
        viewBox="0 0 24 24"
        strokeWidth="4"
        width="24"
      >
        <title>Back</title>
        <path d="M21 17.502a.997.997 0 0 1-.707-.293L12 8.913l-8.293 8.296a1 1 0 1 1-1.414-1.414l9-9.004a1.03 1.03 0 0 1 1.414 0l9 9.004A1 1 0 0 1 21 17.502Z"></path>
      </svg>
      <h4 className="font-bold md:text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {text}
      </h4>
    </header>
  );
};

export default Header;
