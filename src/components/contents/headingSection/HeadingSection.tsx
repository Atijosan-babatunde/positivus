import React from "react";

interface HeadingSectionProps {
  heading: string;
  subheading: string;
}

const HeadingSection: React.FC<HeadingSectionProps> = ({
  heading,
  subheading,
}) => {
  return (
    <div className="flex items-center space-x-8 lg:w-[60%]">
      <div className="px-4 py-3 rounded bg-button-color">
        <h2 className="font-br-bold text-black-background-colors text-xl">{heading}</h2>
      </div>
      <h3 className="text-black-background-colors font-br-medium">{subheading}</h3>
    </div>
  );
};

export default HeadingSection;
