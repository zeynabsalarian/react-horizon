import { useEffect, useState } from "react";
import { getTestProducts } from "../../services/products.service";
import { toast } from "sonner";
import Product from "./Product";
import SectionTitle from "../Template/SectionTitle";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [productData, setProductData] = useState([]);

  const fetchProducts = async () => {
    try {
      const allProducts = await getTestProducts();
      await setProducts(allProducts);

      // console.log("prodcuu", allProducts);

      for (let i = 0; i < 12; ) {
        let myObj = { dataP: allProducts[i], dataV: allProducts[i + 1] };
        setProductData([...productData, myObj]);
        i += 2;
        console.log(productData);
      }
    } catch (err) {
      // toast.error("Products Loaded Failed!!!!!");
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <div>
      <SectionTitle title="Products" />
      <div className="mt-8 space-y-3">
        {products.map((product) => (
          <Product key={product.id} {...product} />
        ))}
        {productData.map((p) => {
          console.log(p);

          <span>{p.dataP}</span>;
        })}
      </div>
    </div>
  );
};

export default Products;
