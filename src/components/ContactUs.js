import React from "react";

const ContactUs = () => {
  return (
    <div className="contact-us-container">
      <div className="m-16">
        <div className="grid place-items-end">
          <div className="bg-purple-300 text-white font-semibold p-10">
            <div className="p-5">
              <h4 className="uppercase text-2xl mb-4">¡Bienvenido a Zahi Artesanal!</h4>
              <h2 className="uppercase text-5xl">Visítanos</h2>
            </div>
            <div className="p-4 text-xl font-normal">
              <p className="mb-4">Cll 110 C # 42 C 78. , Medellín-Antioquia, Colombia</p>
              <p className="mb-4">Zahiartesanal@gmail.com</p>
              <p>+57 (350) 484 4388</p>
            </div>
          </div>
        </div>
      </div>
      <div className="sticky-background">
        <img src="./img/banners/id1-banner2.jpg" alt="img" />
      </div>
    </div>
  );
};

export default ContactUs;


