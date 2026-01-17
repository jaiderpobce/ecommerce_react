import React from "react";
import { aweicon, footer } from './../data/Data';

const Footer = () => {
  return (
    <div className="bg-white text-black py-4 px-2">
      <div className="flex flex-col md:flex-row justify-between">
        <div className="w-full md:w-1/2">
          <div className="flex justify-around uppercase">
            {footer.map((val, index) => (
              <div key={index}>
                <div className="text-xl font-semibold mb-2">{val.header}</div>
                <div className="flex flex-col">
                  {val.title.map((item, key) => (
                    <span key={key} className="mr-2 mb-2 hover:text-purple-500 ">
                      {item.subtitle}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full md:w-1/2 p-4 bg-gray-100 rounded-lg shadow-md mt-4 md:mt-0">
          <h1 className="text-xl text-purple-500 font-semibold mb-2">
            Zahi Promociones
          </h1>
          <p className="text mb-2">
            Suscríbete para promociones Zahi
          </p>
          <div className="flex mb-2">
            <input
              type="text"
              name="text"
              placeholder="Tu email aquí"
              className="flex-grow p-2 border-purple-300 rounded-l mb-2"
            />
            <button
              type="button"
              className="bg-black text-white pt-1 pb-1 px-3 rounded hover:bg-purple-500"
            >
              Suscríbete
            </button>
          </div>
          <div className="flex text-center cursor-pointer">
            {aweicon.slice(2, 4).map((val, index) => (
              <div
                key={index}
                className="bg-white p-2 pr-3 pl-3 mr-2 text-xl hover:bg-purple-500 hover:text-white duration-300"
              >
                {val.icon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;






