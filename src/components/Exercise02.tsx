import React, { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Exercise02() {
  const [product, setProduct] = useState<Product>();

  useEffect(() => {
    setProduct({
      id: 1,
      name: "Coca cola",
      price: 12000,
      quantity: 2,
    });
  }, []);
  return (
    <div>
      {product && (
        <>
          <div>ID : {product.id}</div>
          <div>Name: {product.name}</div>
          <div>Price : {product.price}</div>
          <div>Quantity : {product.quantity}</div>
        </>
      )}
    </div>
  );
}
