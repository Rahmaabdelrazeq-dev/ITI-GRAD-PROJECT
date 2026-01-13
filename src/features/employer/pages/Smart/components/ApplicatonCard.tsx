import type { CardProps } from "../../../../../type/application";

export const ApplicatonCard = ({ title, children, className }: CardProps) => {
  return (
    <div
      className={`bg-white rounded-xl p-6 border border-gray-200 shadow-sm 
      transition-all duration-200 hover:shadow-md hover:-translate-y-1 
      ${className ?? ""}`}
    >
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{title}</h3>
      <div className="text-gray-600">{children}</div>
    </div>
  );
};
