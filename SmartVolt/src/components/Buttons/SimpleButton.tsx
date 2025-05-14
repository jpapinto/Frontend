import React from "react";

interface SimpleButtonProps {
  text?: string;
  onClick?: () => void;
}

const SimpleButton: React.FC<SimpleButtonProps> = ({
  text,
  onClick,
}) => {
  const textClasses = "w-64 h-12 rounded-xl flex flex-col items-center justify-center border-4 text-center text-2xl cursor-pointer transition-colors duration-200 bg-blue-primary border-blue-primary text-white hover:bg-blue-primary-hover hover:border-blue-primary-hover";
  

  return (
    <div className={textClasses} onClick={onClick}>
      <div>{text}</div>
    </div>
  );
};

export default SimpleButton;
