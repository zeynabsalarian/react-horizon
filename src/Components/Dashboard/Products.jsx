import React, { useEffect, useState } from "react";
import { getAllProducts } from "../../services/products.service";
import { toast } from "sonner";

const Products = () => {
  // const [firstSixData, setFirstSixData] = useState([]);
  // const [secondSixData, setSecondSixData] = useState([]);
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    
  };
  useEffect(() => {
    const testP = async () =>{};
  }, []);
  return (
    <div>
      <div>First six Data</div>
      <div>
        {products.map((p) => (
          <div>{p.title}</div>
        ))}
      </div>
    </div>
  );
};

export default Products;
