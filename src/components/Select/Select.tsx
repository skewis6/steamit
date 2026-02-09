import styles from "./Select.module.css";

interface SelectProps {
  onChange: (value: string) => void;
  label: string;
  value: string;
  options: { label: string; value: string }[];
  id: string;
}

export const Select = ({
  value,
  onChange,
  options,
  label,
  id,
}: SelectProps) => {
  return (
    <>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </>
  );
};
