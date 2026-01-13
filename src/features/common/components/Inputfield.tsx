import { InputType } from "../../../enums/input";
import type { InputProps } from "../../../type/component/input";
import { forwardRef } from "react";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      type = InputType.TEXT,
      placeholder = "",
      required = false,
      disabled = false,
      value,
      checked,
      onChange,
      className = "",
      labelClassName,
      error,
      icon,
      registerProps,
      ...rest
    },
    ref
  ) => {
    const isCheckbox = type === InputType.CHECKBOX;

    if (isCheckbox) {
      return (
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            ref={ref}
            type="checkbox"
            name={rest.name}
            id={rest.id || rest.name}
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            className="sr-only"
            {...registerProps}
            {...rest}
          />

          <div className="relative">
            <div
              className={`
                w-6 h-6 rounded border-2 transition-all duration-200 flex items-center justify-center
                ${
                  checked
                    ? "bg-red-800 border-red-800"
                    : "bg-white border-gray-800 hover:border-red-800"
                }
                ${disabled ? "opacity-50 cursor-not-allowed" : ""}
              `}
            >
              {checked && (
                <svg
                  className="w-4 h-4 text-white pointer-events-none"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
          </div>

          {/* الـ Label */}
          <span className="text-base font-medium text-gray-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </span>
        </label>
      );
    }

    return (
      <div className="w-full">
        <label
          htmlFor={rest.id || rest.name}
          className={`block text-base font-medium text-gray-700 mb-2 ${labelClassName}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>

        <div className="relative">
          <input
            ref={ref}
            type={type}
            name={rest.name}
            id={rest.id || rest.name}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            value={value}
            onChange={onChange}
            className={`
              w-full h-10 px-3 text-base font-medium bg-white border-2 
              ${error ? "border-red-500" : "border-gray-800"} 
              rounded-lg outline-none transition-all duration-300 
              placeholder:text-gray-500 focus:border-red-800 
              focus:ring-4 focus:ring-red-800/20
              ${
                disabled ? "bg-gray-100 cursor-not-allowed border-gray-300" : ""
              }
              ${icon ? "pl-12" : ""}
              ${className}
            `
              .replace(/\s+/g, " ")
              .trim()}
            {...registerProps}
            {...rest}
          />

          {/* Icon */}
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              {icon}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && <p className="mt-1 text-sm text-red-600 pl-2">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
