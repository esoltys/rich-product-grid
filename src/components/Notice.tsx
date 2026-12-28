import type { ReactNode } from "react";
import styles from "./Notice.module.css";

/** A message shown where the product grid would be. Use the `alert` role for failures. */
export function Notice({
  title,
  role,
  children,
}: {
  title: string;
  role?: "alert";
  children?: ReactNode;
}) {
  return (
    <section className={styles.notice} role={role}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
