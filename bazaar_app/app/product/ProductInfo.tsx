"use client"

import React, {useEffect, useState} from "react"

import { useRouter } from "next/navigation";

import { ProductInterface } from "../types/productInterface";

interface Props {
  id: string | null;
} // this will be object

const ProductInfo: React.FC<Props> = ({ id }) => {

    const [product, setProduct] = useState<ProductInterface>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const productId: string | null = id;
    
    useEffect(() => {
        const fetchItems = async () => {
          try {

              const response = await fetch(`http://localhost:8080/api/product/getbyid?id=3`);

              if (!response.ok) {
                  throw new Error(`HTTP error! status: ${response.status}`);
              }
              const data: ProductInterface = await response.json();
              setProduct(data);

          } catch (err: any) {
              setError(err.message);
          } finally {
              setLoading(false);
          }
        };
        fetchItems();
    }, []);

    console.log(product?.description)
  
    if (loading) return <p>Loading items...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            {product?.productName}
        </div>
    )
}

export default ProductInfo;