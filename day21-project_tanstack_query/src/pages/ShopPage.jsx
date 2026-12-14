import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProductsDataApi } from "../api/productApi";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import { useQuery } from "@tanstack/react-query";
import { useProduct_API } from "../hooks/productHook";

const ShopPage = () => {
  const { isPending, data, error } = useProduct_API();
  if (error) {
    return <h1>{error.message}</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isPending
          ? Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          : data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </div>
  );
};

export default ShopPage;
