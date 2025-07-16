import React from "react";

import { ListingsInterface } from "../types/listingsInterface";

interface Props {
  props: ListingsInterface[];
}

const Listings: React.FC<Props> = ({ props }) => {

    // const {tempList} = props;

    return (
        <div>
            <h2>Listings:</h2>
            <ul className="flex-col gap-2">
                {props.map((props) => (
                    <li key={props.id}>
                        <div className="flex gap-1 border border-amber-500 w-xl">
                            <h3 className="">{props.name}</h3>
                            {props.price}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Listings;