import styles from "./styles.module.css";

const LoadingBox = ({
  children,
  loading,
}: {
  children: React.ReactNode;
  loading: boolean;
}) => {
  return loading ? (
    <div className={styles.wrapper}>
      <div className={styles.spinner}></div>
      <p className={styles.text}>Loading...</p>
    </div>
  ) : (
    children
  );
};

export default LoadingBox;
