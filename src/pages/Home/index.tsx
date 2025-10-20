import { SearchInput } from "@/components";
import { ProductsList } from "@/domains/Product/components";
import { useAppSelector } from "@/store";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

const Home = () => {
  const [searchValue, setSearchValue] = useState("");

  const { items } = useAppSelector((state) => state.products);

  const filteredProducts = useMemo(() => {
    if (!searchValue) return items;
    return items.filter((p) =>
      p.title.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [items, searchValue]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Products</h1>

      {!!items.length && (
        <SearchInput
          style={{ marginBottom: "16px" }}
          onSearch={setSearchValue}
        />
      )}
      <ProductsList data={filteredProducts} />
    </motion.div>
  );
};

export default Home;
