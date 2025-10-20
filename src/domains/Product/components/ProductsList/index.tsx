import { NoDataBox } from "@/components";
import styles from "./styles.module.css";
import { type Product, type ProductId } from "@/types";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/store";
import FavoriteProductButton from "../FavoriteProductButton";

interface ProductsListProps {
  data: Product[];
}

const ProductsList = ({ data }: ProductsListProps) => {
  const navigate = useNavigate();

  const favorites = useAppSelector((state) => state.favorites.items);

  const redirectToProduct = (id: ProductId) => {
    navigate(`/product/${id}`);
  };

  return (
    <NoDataBox dataExists={data.length > 0}>
      <div className={styles.grid}>
        {data.map((product: Product) => {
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
                <FavoriteProductButton
                  productId={product.id}
                  favorites={favorites}
                />
              </div>
            </div>
          );
        })}
      </div>
    </NoDataBox>
  );
};

export default ProductsList;
