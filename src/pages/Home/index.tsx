import { LoadingBox, ErrorBox, SearchInput } from "@/components";
import { ProductsList } from "@/domains/Product/components";
import { useAppDispatch, useAppSelector } from "@/store";
import { fetchProducts } from "@/store/productsSlice";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const Home = () => {
  const dispatch = useAppDispatch();

  const [searchValue, setSearchValue] = useState("");

  const { items, loading, error } = useAppSelector((state) => state.products);

  const filteredProducts = useMemo(() => {
    if (!searchValue) return items;
    return items.filter((p) =>
      p.title.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [items, searchValue]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Products</h1>
      <LoadingBox loading={loading}>
        <ErrorBox error={error}>
          {!!items.length && (
            <SearchInput
              style={{ marginBottom: "16px" }}
              onSearch={setSearchValue}
            />
          )}
          <ProductsList data={filteredProducts} />
        </ErrorBox>
      </LoadingBox>
    </motion.div>
  );
};

export default Home;
