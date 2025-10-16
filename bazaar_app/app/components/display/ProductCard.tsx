import { ProductInterface } from "@/app/types/modelInter/productInterface";
import Link from "next/link";
import BasicImg from "./BasicImg";
import AddToCart from "../buttons/AddToCart";
import AddToCartSml from "../buttons/AddToCartSml";


const ProductCard: React.FC<ProductInterface> = ({
    id,
    productURL,
    productName,
    productPrice
}) => {

    return (
        <Link 
            key={id} 
            href={`/product?id=${id}`}
            className="hover:shadow-md  rounded-md bg-white "
            // 
            >
                <div 
                    className="flex flex-col gap-1">
                {/* <img 
                    src={`${productURL}`}
                    alt="image"
                    className=" object-cover w-full bg-white rounded-t-md" /> */}
                <BasicImg 
                    url={`${productURL}`} 
                    style="object-cover w-full bg-white rounded-t-md" 
                    wid={200} hei={200} alt=""  />

                
                <div className="flex justify-between align-middle pb-1">
                    <h2 className="text-md font-semibold pl-1 ml-1 ">{productName}</h2>
                    <p className="text-md font-semibold pr-1 text-green-800">${productPrice}</p>
                    <AddToCartSml data={id} />
                </div>
            </div>
        </Link>
    )
}

export default ProductCard;