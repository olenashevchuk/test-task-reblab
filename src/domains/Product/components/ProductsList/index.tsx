import { NoDataBox } from "@/components";
import styles from "./styles.module.css";
import { type Product, type ProductId } from "@/types";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ProductsListProps {
  data: Product[];
  favorites?: string[];
}

const ProductsList = ({ data, favorites }: ProductsListProps) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  const redirectToProduct = (id: ProductId) => {
    navigate(`/product/${id}`);
  };

  return (
    <NoDataBox dataExists={data.length > 0}>
      <div className={styles.grid}>
        {data.map((product: Product) => {
          // const isFavorite = favorites?.includes(product.id);

          return (
            <div
              key={product.id}
              className={styles.card}
              onClick={() => redirectToProduct(product.id)}
            >
              <img
                src={product.image}
                alt={product.title}
                className={styles.image}
              />
              <div className={styles.infoWrapper}>
                <div>
                  <h3 className={styles.title}>{product.title}</h3>
                  <p className={styles.price}>{product.price} $</p>
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  type="button"
                  className={`${styles.favoriteBtn} ${
                    isFavorite ? styles.active : ""
                  }`}
                >
                  {isFavorite ? (
                    <img
                      src="/icons/heart-filled.svg"
                      width="20"
                      alt="Favorite"
                    />
                  ) : (
                    <img src="/icons/heart.svg" width="20" alt="Favorite" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </NoDataBox>
  );
};

export default ProductsList;
