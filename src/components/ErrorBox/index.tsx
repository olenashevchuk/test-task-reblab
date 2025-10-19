import styles from "./styles.module.css";

const ErrorBox = ({
  children,
  error,
}: {
  children: React.ReactNode;
  error: string | null;
}) => {
  return error ? (
    <div className={styles.wrapper}>
      <div className={styles.icon}>⚠️</div>
      <p className={styles.text}>{error}</p>
    </div>
  ) : (
    children
  );
};

export default ErrorBox;
