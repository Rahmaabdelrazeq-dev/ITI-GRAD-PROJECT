import type { TitleProps } from "../../../type/component/title";

const Title = ({ title }: TitleProps) => {
  return <h1 className="text-2xl font-bold text-grey-900">{title}</h1>;
};

export default Title;
