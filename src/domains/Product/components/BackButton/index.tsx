import { useNavigate } from "react-router-dom";
import style from "./styles.module.css";
const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <button className={style.backBtn} onClick={handleBack} type="button">
      Back
    </button>
  );
};

export default BackButton;
