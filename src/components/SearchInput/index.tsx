import { useState, useMemo } from "react";
import styles from "./styles.module.css";

const debounce = <T extends (arg: string) => void>(
  fn: T,
  delay: number
): ((arg: string) => void) => {
  let timer: ReturnType<typeof setTimeout>;

  return (arg: string) => {
    clearTimeout(timer);
    timer = setTimeout(fn, delay, arg);
  };
};

const SearchInput = ({
  onSearch,
  placeholder = "Search...",
  style,
  delay = 300,
}: {
  onSearch?: (value: string) => void;
  placeholder?: string;
  style?: React.CSSProperties;
  delay?: number;
}) => {
  const [value, setValue] = useState("");

  const debouncedSearch = useMemo(
    () =>
      debounce((val: string) => {
        onSearch?.(val);
      }, delay),
    [onSearch, delay]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    debouncedSearch(newValue);
  };

  return (
    <div className={styles.wrapper} style={style}>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className={styles.input}
      />
      {value && (
        <button
          className={styles.clearBtn}
          onClick={() => {
            setValue("");
            onSearch?.("");
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchInput;
