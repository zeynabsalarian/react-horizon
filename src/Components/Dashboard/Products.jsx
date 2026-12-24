import { useEffect, useState } from "react";
import { getTestProducts } from "../../services/products.service";
import { toast } from "sonner";
import Product from "./Product";
import SectionTitle from "../Template/SectionTitle";
import LineChartIndex from "./charts/LineChartIndex";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [productData, setProductData] = useState([]);

  const fetchProducts = async () => {
    try {
      const allProducts = await getTestProducts();
      await setProducts(allProducts);

      // console.log("prodcuu", allProducts);

      const newProduct = [];
      for (let i = 0; i < 12; ) {
        // let myObj = { dataP: allProducts[i], dataV: allProducts[i + 1] };
        // newProduct = [
        //   ...newProduct,
        //   { dataP: allProducts[i], dataV: allProducts[i + 1] },
        // ];
        newProduct.push({
          dataP: allProducts[i].price,
          dataV: allProducts[i + 1].price,
        });
        i += 2;
      }
      console.log(newProduct);

      setProductData(newProduct);
    } catch (err) {
      // toast.error("Products Loaded Failed!!!!!");
    }
    // console.log(productData);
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
        <LineChartIndex data={productData} />
      </div>
    </div>
  );
};

export default Products;
