import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { Auth } from "../context/AppContext";

const ProductPage = () => {
  const { searchData, productsData, setProductsData } = useContext(Auth);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const getProducts = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProductsData(res.data);
    } catch (error) {
      console.log("error in products api", error);
    }
  };

  useEffect(() => {
    // if (!searchData) return;
    const timeout = setTimeout(() => {
      let result = productsData.filter((val) => {
        return val.title.toLowerCase().includes(searchData.toLowerCase());
      });
      setProductsData(result)
    }, 700);
    return () => clearTimeout(timeout);
  }, [searchData]);

  useEffect(() => {
    getProducts();
  }, [productsData]);
  return (
    <div className="grid grid-cols-4 gap-3 mt-3 p-3">
      {productsData.map((val) => {
        return <ProductCard key={val.id} product={val} />;
      })}
    </div>
  );
};

export default ProductPage;
