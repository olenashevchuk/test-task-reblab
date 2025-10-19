import styles from "./styles.module.css";
import { useNavigate } from "react-router";

const NotFound = () => {
  let navigate = useNavigate();

  const backHome = () => {
    navigate("/");
  };
  return (
    <div className={styles.wrapper}>
      <div className={styles.icon}>🛑</div>
      <p className={styles.text}>Not found</p>
      <button onClick={backHome}>Back Home</button>
    </div>
  );
};

export default NotFound;
