import type { BasicInfoDataProps } from "../../../../../type/candidateProfile";
import { Copy, Mails } from "lucide-react";

const InfoData = ({
  data,
  className,
  copy,
  email,
  handleFunction,
}: BasicInfoDataProps) => {
  return (
    <div className="flex flex-row items-center justify-center mt-2 ml-2">
      <p className={className}>{data}</p>
      {copy ? (
        <Copy
          className={`${className} ms-2`}
          size={18}
          onClick={handleFunction}
        />
      ) : null}
      {email ? (
        <Mails
          className={`${className} ms-2`}
          size={18}
          onClick={handleFunction}
        />
      ) : null}
    </div>
  );
};

export default InfoData;
