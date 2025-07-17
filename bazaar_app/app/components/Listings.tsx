import React from "react";

import { ListingsInterface } from "../types/listingsInterface";

interface Props {
  props: ListingsInterface[];
}

const Listings: React.FC<Props> = ({ props }) => {

    // const {tempList} = props;

    return (
        <div className="w-full flex justify-center">
            <div className="w-full flex-col pt-4">
                
                <h1 className="py-2">Listings:</h1>
                <ul className="grid grid-cols-3 gap-2">
                    {props.map((props) => (
                        <li key={props.id}>
                            <div 
                            className="flex-col gap-1 border rounded-sm border-amber-500
                                px-2 py-2"
                            >
                                <h2 className="text-xl">{props.productName}</h2>
                                <p>${props.productPrice}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Listings;