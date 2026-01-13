import {
  FormProvider,
  useForm,
  useFormContext,
  type UseFormReturn,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./Inputfield";
import { Button } from "./Button";
import type {
  FormButton,
  FormField,
  FormProps,
} from "../../../type/component/form";

// ---- Individual field component ----
const FormFieldComponent = <T extends FieldValues>({
  field,
  register,
  errors,
}: {
  field: FormField<T>;
  register: UseFormReturn<T>["register"];
  errors: UseFormReturn<T>["formState"]["errors"];
}) => {
  const errorMessage = errors[field.name as keyof T]?.message as
    | string
    | undefined;
  const registerProps = register(field.name as Path<T> & string);

  return (
    <div key={field.name} className={field.containerClassName}>
      <Input
        label={field.label}
        type={field.type}
        placeholder={field.placeholder}
        required={field.required}
        disabled={field.disabled}
        className={field.className}
        error={errorMessage}
        icon={field.icon}
        {...registerProps}
      />
    </div>
  );
};

// ---- Main Form component ----
export function Form<T extends FieldValues>({
  onSubmit,
  fields = [],
  buttons = [],
  defaultValues,
  schema,
  className = "",
  children,
  formTitle,
  formDescription,
  footerContent,
}: FormProps<T>) {
  const methods = useForm<T>({
    resolver: zodResolver(schema as any),
    defaultValues,
  });

  const { isLoading } = methods.formState;

  return (
    <div className="space-y-6">
      {(formTitle || formDescription) && (
        <div className="text-center">
          {formTitle && <h2 className="text-2xl font-bold">{formTitle}</h2>}
          {formDescription && (
            <p className="mt-2 text-gray-600">{formDescription}</p>
          )}
        </div>
      )}

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className={className}>
          <div className="space-y-4">
            {fields.map((field) => (
              <FormFieldComponent
                key={field.name}
                field={field}
                register={methods.register}
                errors={methods.formState.errors}
              />
            ))}

            {children && children(methods)}

            {buttons.map((button, index) => (
              <Button
                key={index}
                type={button.type}
                disabled={button.disabled || button.isLoading || isLoading}
                isLoading={button.isLoading}
                onClick={button.onClick}
                className={`w-full ${button.className || ""}`}
                text={button.text}
              />
            ))}
          </div>
        </form>
      </FormProvider>

      {footerContent && <div className="text-center">{footerContent}</div>}
    </div>
  );
}

// ---- Exports ----
export { useFormContext };
export type { FieldValues, UseFormReturn } from "react-hook-form";
export type { FormField, FormButton };
