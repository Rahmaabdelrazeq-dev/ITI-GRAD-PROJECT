import type { InputType } from "../../enums/input";
import type { UseFormRegisterReturn } from "react-hook-form";

type HTMLInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "prefix" | "type" | "ref" | "onChange" | "onBlur" | "value"
>;

export interface InputProps extends Omit<HTMLInputProps, "name"> {
  /** The label text displayed above the input */
  label: string;

  /** The name of the input, used for form submission and React Hook Form registration */
  name?: string;

  /** The type of the input element */
  type?: InputType;

  /** Placeholder text */
  placeholder?: string;

  /** Whether the input is required */
  required?: boolean;

  /** Whether the input is disabled */
  disabled?: boolean;

  /** The value of the input */
  value?: string | number | readonly string[];

  /** Change handler */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;

  /** Additional CSS class name */
  className?: string;
  labelClassName?: string;

  /** Error message to display below the input */
  error?: string;

  /** React Hook Form register return props */
  registerProps?: Partial<UseFormRegisterReturn>;

  /** Whether to show loading state */
  isLoading?: boolean;

  /** Icon to display inside the input */
  icon?: React.ReactNode;
}
