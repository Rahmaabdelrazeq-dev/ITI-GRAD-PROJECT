import type {
  FieldValues,
  UseFormReturn,
  SubmitHandler,
  DefaultValues,
  Path,
} from "react-hook-form";
import type { ZodType } from "zod";
import type { ReactNode } from "react";
import type { InputProps } from "./input";
import type { ButtonProps } from "./button";

// ---- Form field config ----
export type FormField<T extends FieldValues> = {
  name: Path<T>; // type-safe field name
  label: string;
  type?: InputProps["type"];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  containerClassName?: string;
  icon?: React.ReactNode;
};

// ---- Form buttons config ----
export type FormButton = {
  text: string;
  type?: ButtonProps["type"];
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  isLoading?: boolean;
};

// ---- Props for Form component ----
export interface FormProps<T extends FieldValues> {
  onSubmit: SubmitHandler<T>;
  fields?: FormField<T>[];
  buttons?: FormButton[];
  defaultValues?: DefaultValues<T>;
  schema: ZodType<T>;
  className?: string;
  children?: (methods: UseFormReturn<T>) => ReactNode;
  formTitle?: string;
  formDescription?: string | ReactNode;
  showDivider?: boolean;
  footerContent?: ReactNode;
  isLoading?: boolean;
}
