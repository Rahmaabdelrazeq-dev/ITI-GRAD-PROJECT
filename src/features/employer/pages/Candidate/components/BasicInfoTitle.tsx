import type { BasicInfoTitleProps } from "../../../../../type/candidateProfile";

const InfoTitle = ({ title, icon }: BasicInfoTitleProps) => {
  return (
    <div className="flex flex-row mt-2">
      {icon}
      <h4 className="font-semibold text-gray-500">{title} </h4>
    </div>
  );
};

export default InfoTitle;
