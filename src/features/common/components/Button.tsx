import { ButtonType } from "../../../enums/button";
import type { ButtonProps } from "../../../type/component/button";

export const Button = ({
  text,
  children,
  disabled = false,
  isLoading = false,
  onClick,
  className = "",
  type = ButtonType.BUTTON,
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`
        relative
        h-10 px-6
        font-medium text-base
        rounded-lg
        shadow-lg hover:shadow-xl
        transform hover:scale-105 active:scale-95
        transition-all duration-200 ease-out
        flex items-center justify-center gap-3
        from-red-900  to-red-800
        ${
          disabled || isLoading
            ? "opacity-60 cursor-not-allowed shadow-md hover:scale-100"
            : "cursor-pointer"
        }
        ${isLoading ? "cursor-wait" : ""}
        ${className} 
      `}
    >
      {/* Loading Spinner */}
      {isLoading && (
        <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="16"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}

      {/* النص: يدعم text أو children */}
      {children !== undefined ? children : text}
    </button>
  );
};
