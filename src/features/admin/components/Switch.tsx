import Switch from "react-switch";
import type { ISwitch } from "../../../type/component/switch";

const AppSwitch = ({ key, checked, handleChange }: ISwitch) => {
  return (
    <Switch
      key={key || 0}
      onChange={(checked) => handleChange(checked)}
      checked={checked}
      onColor="#9f0712"
      handleDiameter={30}
      uncheckedIcon={false}
      checkedIcon={false}
      boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
      activeBoxShadow="0px 0px 1px 10px rgba(0, 0, 0, 0.2)"
      height={20}
      width={48}
      className="md:me-2 ms-2 me-2"
    />
  );
};

export default AppSwitch;
