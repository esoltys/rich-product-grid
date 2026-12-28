import { useId } from "react";
import styles from "./CategoryFilter.module.css";

/** Chooses one category, or `null` for all of them. */
export function CategoryFilter({
  categories,
  selected,
  onChange,
}: {
  categories: string[];
  selected: string | null;
  onChange: (category: string | null) => void;
}) {
  const id = useId();

  return (
    <div className={styles.filter}>
      <label htmlFor={id}>Category</label>
      <select
        id={id}
        value={selected ?? ""}
        onChange={(event) => onChange(event.target.value || null)}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {capitalize(category)}
          </option>
        ))}
      </select>
    </div>
  );
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
