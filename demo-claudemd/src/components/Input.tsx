import { useId, type ComponentPropsWithoutRef } from "react";
import styles from "./Input.module.css";

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & {
  label: string;
  id?: string;
  error?: string;
};

export function Input({ label, id, error, className, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  const classes = [styles.input, error && styles.invalid, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles.field}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <input
        id={inputId}
        className={classes}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
