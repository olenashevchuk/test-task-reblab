import styles from "./styles.module.css";

const NoDataBox = ({
  dataExists,
  children,
}: {
  children: React.ReactNode;
  dataExists: boolean;
}) => {
  return dataExists ? (
    children
  ) : (
    <div className={styles.wrapper}>
      <p className={styles.text}>No data exist...</p>
    </div>
  );
};

export default NoDataBox;
