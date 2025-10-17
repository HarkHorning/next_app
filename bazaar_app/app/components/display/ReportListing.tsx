'use client'

import { PortfolioInterface } from "@/app/types/modelInter/PortfolioInterface"

interface ProductReportInterface {
    id?: number,
    productName?: string,
    productPrice?: number | string,
    description?: string,
    productRating?: number | string,
    productURL?: string
    portfolio?: string,
    amountSold?: number | string
}

const ReportInfo: React.FC<ProductReportInterface> = ({
    productName,
    portfolio,
    productRating,
    productPrice,
    amountSold
}) => {

    // const { innerWidth : scrWidth } = window;

    if (typeof productPrice !== 'string') {
        productPrice = "$" + productPrice
    }

    return (
        <li className="grid_custom p-1 border-b-1 gap-1">
            <h2 className="border-l-2 border-gray-300 px-2">{productName}</h2>
            <h2 className="border-l-2 border-gray-300 px-2">{portfolio}</h2>
            <h2 className="border-l-2 border-gray-300 px-2">{productRating} of 5</h2>
            <h2 className="border-l-2 border-gray-300 px-2">{productPrice}</h2>
            <h2 className="border-l-2 border-gray-300 px-2 place-items-end">{amountSold}</h2>
        </li>
    )
}


export default ReportInfo;