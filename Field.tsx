import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { AlertCircle } from "@/components/Icons";
import { cn } from "@/utils/cn";

type SharedProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  hint?: string;
  required?: boolean;
  containerClassName?: string;
};

type BaseControlProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "value" | "onChange" | "className" | "required"
> & { prefix?: string };

type TextFieldProps = SharedProps & BaseControlProps;

type TextAreaProps = SharedProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "value" | "onChange" | "className" | "required">;

function FieldMessage({
  id,
  error,
  hint,
}: {
  id: string;
  error?: string | null;
  hint?: string;
}) {
  if (error) {
    return (
      <p
        id={`${id}-error`}
        role="alert"
        className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-bara-600"
      >
        <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" />
        <span>{error}</span>
      </p>
    );
  }
  if (hint) {
    return (
      <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-charcoal-500">
        {hint}
      </p>
    );
  }
  return null;
}

function Label({
  id,
  label,
  required,
}: {
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="mb-1.5 flex items-baseline gap-1 text-sm font-medium text-charcoal-800"
    >
      {label}
      {required ? (
        <span aria-hidden className="text-bara-600">
          *
        </span>
      ) : null}
    </label>
  );
}

const CONTROL_WRAPPER =
  "flex items-stretch overflow-hidden rounded-xl border bg-sand-50 transition-colors duration-150";
const CONTROL_OK =
  "border-charcoal-900/15 focus-within:border-charcoal-900/45 focus-within:ring-2 focus-within:ring-charcoal-900/10";
const CONTROL_ERROR = "border-bara-500 focus-within:ring-2 focus-within:ring-bara-500/20";
// `text-base` di layar kecil mencegah peramban seluler memperbesar halaman saat input difokuskan.
const CONTROL_INPUT =
  "min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-charcoal-950 outline-none placeholder:text-charcoal-400 md:text-sm";

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  required,
  prefix,
  containerClassName,
  ...rest
}: TextFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("min-w-0", containerClassName)}>
      <Label id={id} label={label} required={required} />
      <div className={cn(CONTROL_WRAPPER, error ? CONTROL_ERROR : CONTROL_OK)}>
        {prefix ? (
          <span
            aria-hidden
            className="flex select-none items-center border-r border-charcoal-900/10 bg-sand-100 px-3.5 text-sm font-medium text-charcoal-600"
          >
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={CONTROL_INPUT}
          {...rest}
        />
      </div>
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}

export function TextArea({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  required,
  containerClassName,
  rows = 4,
  ...rest
}: TextAreaProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("min-w-0", containerClassName)}>
      <Label id={id} label={label} required={required} />
      <div className={cn(CONTROL_WRAPPER, error ? CONTROL_ERROR : CONTROL_OK)}>
        <textarea
          id={id}
          value={value}
          rows={rows}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(CONTROL_INPUT, "resize-y leading-relaxed")}
          {...rest}
        />
      </div>
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}
