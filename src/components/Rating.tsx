import styles from "./Rating.module.css";

const MAX = 5;

/** An average rating out of 5, drawn as part-filled stars and read out as a sentence. */
export function Rating({ rate, count }: { rate: number; count: number }) {
  return (
    <p className={styles.rating}>
      <span className="visually-hidden">
        Rated {rate} out of {MAX} by {count} customers
      </span>
      <span
        aria-hidden="true"
        className={styles.stars}
        style={{ "--filled": `${(rate / MAX) * 100}%` } as React.CSSProperties}
      >
        {"★".repeat(MAX)}
      </span>
      <span aria-hidden="true">
        {rate} ({count})
      </span>
    </p>
  );
}
