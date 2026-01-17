import React from 'react';

const Heading = ({ title, description }) => {
  return (
    <div>
      <h1 className="font-bold text-4x1 m-2 p-2 uppercase">{title}</h1>
      <p className="mb-8 uppercase">{description}</p>
    </div>
  );
};

export default Heading

