import styles from "./PromoBanner.module.css";

/** A short promotional message across the full width it is given. */
export function PromoBanner({ title, text }: { title: string; text?: string }) {
  return (
    <section className={styles.banner}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </section>
  );
}
