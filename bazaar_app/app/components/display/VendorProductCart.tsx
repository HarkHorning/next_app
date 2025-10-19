import { ProductInterface } from "@/app/types/modelInter/productInterface";
import Link from "next/link";


const VendorProductCard: React.FC<ProductInterface> = ({
    id,
    productURL,
    productName,
    productPrice
}) => {

    return (
        <Link 
            key={id} 
            href={{pathname: '/customer/vendor/editproduct', query: {
                    id: id,
                }}}
            className="hover:shadow-md w-full shadow-sm rounded-md bg-white "
        >
            <div 
            className="flex flex-col gap-2"
            >
                <img 
                    src={`${productURL}`}
                    alt="image"
                    className=" object-cover w-1/4 bg-white rounded-t-md" />

                
                <div className="flex justify-between pb-2">
                    <h2 className="text-md font-semibold pl-4 ">{productName}</h2>
                    <p className="text-md font-semibold pr-3 text-green-700">${productPrice}</p>
                </div>
            </div>
        </Link>
    )
}

export default VendorProductCard;