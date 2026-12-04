import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = ComponentPropsWithoutRef<"section"> & {
  header?: ReactNode;
};

export function Card({ header, children, className, ...props }: CardProps) {
  const classes = [styles.card, className].filter(Boolean).join(" ");

  return (
    <section className={classes} {...props}>
      {header ? <header className={styles.header}>{header}</header> : null}
      <div className={styles.content}>{children}</div>
    </section>
  );
}
