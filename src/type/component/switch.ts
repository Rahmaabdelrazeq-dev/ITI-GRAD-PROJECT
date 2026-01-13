export interface ISwitch {
  key: number;
  checked: boolean;
  handleChange: (checked: boolean) => void;
}
