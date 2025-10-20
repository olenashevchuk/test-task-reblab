import styles from "./styles.module.css";
import { type ProductId } from "@/types";
import { addFavorite, removeFavorite } from "@/store/favoriteSlice";
import { useAppDispatch } from "@/store";

interface ProductsListProps {
  productId: ProductId;
  favorites: ProductId[];
}

const FavoriteProductButton = ({ productId, favorites }: ProductsListProps) => {
  const dispatch = useAppDispatch();

  const handleFavorite = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: ProductId
  ) => {
    e.stopPropagation();

    if (favorites.includes(id)) {
      dispatch(removeFavorite(id));
      localStorage.setItem(
        "favoriteProducts",
        JSON.stringify(favorites.filter((favId) => favId !== id))
      );
    } else {
      dispatch(addFavorite(id));
      localStorage.setItem(
        "favoriteProducts",
        JSON.stringify([...favorites, id])
      );
    }
  };

  const isFavorite = favorites.includes(productId);

  return (
    <button
      onClick={(e) => handleFavorite(e, productId)}
      type="button"
      className={styles.favoriteBtn}
    >
      {isFavorite ? (
        <img src="/icons/heart-filled.svg" width="20" alt="Favorite" />
      ) : (
        <img src="/icons/heart.svg" width="20" alt="Favorite" />
      )}
    </button>
  );
};

export default FavoriteProductButton;
