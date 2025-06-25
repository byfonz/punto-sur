import React from "react";

const SectionLocation = () => {
  return (
    <div className="w-full py-10 justify-items-center">
      <div className="container pb-8 space-y-4 lg:space-y-8 justify-items-center border-b border-gray-200">
        <h4 className="text-xl lg:text-5xl">Vive en el centro del <span className="font-semibold text-primary">futuro de Mexicali</span></h4>
        <iframe
          width="600"
          height="450"
          loading="lazy"
          allowFullScreen
          referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed/v1/place?key=AIzaSyAidxEgE6SCVq66UK3IsPbRv_-jhk8Ea9c&q=Punto+Sur,Mexicali+Mexico"
          style={{
            border: 0,
            width: "100%",
            height: "600px",
          }}
        />
      </div>
    </div>
  );
};

export default SectionLocation;
