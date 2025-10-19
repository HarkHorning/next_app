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
    created?: Date | string | undefined
    modified?: Date | string | undefined
}

const ReportInfo: React.FC<ProductReportInterface> = ({
    productName,
    portfolio,
    productRating,
    productPrice,
    amountSold,
    created,
    modified
}) => {

    // const { innerWidth : scrWidth } = window;

    if (typeof productPrice !== 'string') {
        productPrice = "$" + productPrice
    }


    if (created !== undefined && created !== 'Created') {

        created = new Date(created)
        created = created.toLocaleDateString();
    }

    if (modified !== undefined && modified !== 'Last Modified') {
        modified = new Date(modified)
        modified = modified.toLocaleDateString()
    }

    return (
        <li className="grid grid-cols-7 p-1 border-b-1 gap-1">
            <h2 className="border-l-2 border-gray-300 px-2 w-max">{productName}</h2>
            <h2 className="border-l-2 border-gray-300 px-2 w-max">{portfolio}</h2>
            <h2 className="border-l-2 border-gray-300 px-2 w-max">{productRating} of 5</h2>
            <h2 className="border-l-2 border-gray-300 px-2 w-max">{created?.toString()}</h2>
            <h2 className="border-l-2 border-gray-300 px-2 w-max">{modified?.toString()}</h2>
            <h2 className="border-l-2 border-gray-300 px-2 w-max">{productPrice}</h2>
            <h2 className="border-l-2 border-gray-300 px-2 w-max place-items-end">{amountSold}</h2>
        </li>
    )
}


export default ReportInfo;