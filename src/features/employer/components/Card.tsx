import type { CardProps } from "../../../type/component/card";

export const Card = ({ children, className }: CardProps) => {
  return (
    <div
      className={`bg-white rounded-xl p-6 border border-gray-200 shadow-sm 
      transition-all duration-200 hover:shadow-md hover:-translate-y-1 
      ${className ?? ""}`}
    >
      {children}
    </div>
  );
};
