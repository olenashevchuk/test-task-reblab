import { LoadingBox, ErrorBox } from "@/components";
import { ProductsList } from "@/domains/Product/components";
import { useAppDispatch, useAppSelector } from "@/store";
import { fetchProducts } from "@/store/productsSlice";
import { useEffect } from "react";

const Home = () => {
  const dispatch = useAppDispatch();

  const { items, loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <>
      <h1>Products</h1>
      <LoadingBox loading={loading}>
        <ErrorBox error={error}>
          <ProductsList data={items} />
        </ErrorBox>
      </LoadingBox>
    </>
  );
};

export default Home;
