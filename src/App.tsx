import { Routes, Route } from "react-router-dom";
import "./App.css";
import { Home, Product, NotFound } from "./pages";
import { useAppDispatch, useAppSelector } from "@/store";
import { fetchProducts } from "@/store/productsSlice";
import { useEffect } from "react";
import { LoadingBox, ErrorBox } from "@/components";

function App() {
  const dispatch = useAppDispatch();

  const { loading, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <LoadingBox loading={loading}>
      <ErrorBox error={error}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBox>
    </LoadingBox>
  );
}

export default App;
