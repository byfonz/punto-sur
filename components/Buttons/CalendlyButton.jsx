'use client';
import React, { useState, useEffect } from "react";

const CalendlyButton = ({ url }) => {
  
  const handleClick = () => {
    window.open(url, '_blank','noopener,noreferrer');
  }

  return (
    <button
      onClick={handleClick}
      className="button button-calendly"
    >
      Agenda con {"  "}
      <img src="https://res.cloudinary.com/dwjc5oivl/image/upload/v1751648830/calendly-logo-main-white_pkesky.png" alt="" className="calendly-logo"/>
      
    </button>
  );
};

export default CalendlyButton;

