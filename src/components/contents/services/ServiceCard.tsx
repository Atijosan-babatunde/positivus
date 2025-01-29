import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  bgColor?: string; // Optional background color
  textColor?: string; // Optional text color
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  image,
  bgColor = "bg-gray-100", // Default background color
  textColor = "text-black", // Default text color
}) => {
  return (
    <div className={`w-full max-w-xl mt-16 p-6 rounded-xl shadow-md ${bgColor} relative`}>
      {/* Title */}
      <h3 className={`inline-block px-2 py-1 rounded-md ${textColor} bg-lime-400 font-bold`}>
        {title}
      </h3>

      {/* Image */}
      <div className="w-32 h-32 flex-shrink-0 ml-auto">
        <img src={image} alt={title} className="w-full h-full object-contain" />
      </div>

      {/* Learn More */}
      <div className="flex items-center space-x-2 text-black font-medium cursor-pointer">
        <div className="w-6 h-6 bg-black text-white flex items-center justify-center rounded-full">
          →
        </div>
        <span>Learn more</span>
      </div>
    </div>
  );
};

export default ServiceCard;
