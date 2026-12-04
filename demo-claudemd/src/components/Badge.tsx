import type { ComponentPropsWithoutRef } from "react";
import styles from "./Badge.module.css";

type BadgeVariant = "primary" | "neutral" | "danger" | "success";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant?: BadgeVariant;
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: BadgeProps) {
  const classes = [styles.badge, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return <span className={classes} {...props} />;
}
