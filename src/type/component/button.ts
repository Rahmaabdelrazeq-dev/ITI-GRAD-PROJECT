import type { ButtonType, ButtonVariant, ButtonSize } from "../../enums/button";
import type { ReactNode, ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  children?: ReactNode;
  isLoading?: boolean;
  className?: string;
  type?: ButtonType;
  variant?: ButtonVariant;
  size?: ButtonSize;
}
