import React from 'react';
import '../css/Favorites.css';

const Footer = () => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const nameColors = [
    'text-red-500',
    'text-orange-500',
    'text-yellow-500',
    'text-green-500',
    'text-blue-500',
    'text-purple-500',
  ];
  const name = 'JoeDev';

  return (
    <div className=" favorites text-center py-4 bg-gray-100 mt-10 shadow-inner rounded-t-xl">
      <p className="text-sm text-gray-600 mb-2">{formattedDate}</p>
      <h2 className="text-lg font-bold">
        {name.split('').map((letter, index) => (
          <span key={index} className={nameColors[index % nameColors.length]}>
            {letter}
          </span>
        ))}
      </h2>
    </div>
  );
};

export default Footer;
