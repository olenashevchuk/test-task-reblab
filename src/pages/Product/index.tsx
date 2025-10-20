import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppSelector } from "@/store";
import { type ProductId } from "@/types";
import styles from "./styles.module.css";
import {
  BackButton,
  FavoriteProductButton,
} from "@/domains/Product/components";

const Product = () => {
  const { id = "" } = useParams<{ id: ProductId }>();

  const product = useAppSelector((state) => state.products.entities[id]);
  const favorites = useAppSelector((state) => state.favorites.items);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <BackButton />
      <div className={styles.container}>
        <img src={product.image} alt={product.title} className={styles.image} />
        <div className={styles.info}>
          <div className={styles.headerWrapper}>
            <h1 className={styles.title}>{product.title}</h1>
            <FavoriteProductButton productId={id} favorites={favorites} />
          </div>
          <p className={styles.description}>{product.description}</p>
          <p className={styles.price}>Price: ${product.price}</p>
          <p className={styles.category}>Category: {product.category}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Product;
