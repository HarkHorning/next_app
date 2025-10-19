import { PortfolioInterface } from "./PortfolioInterface"

export interface ProductInterface {
    id?: number,
    productName?: string,
    productPrice?: number,
    description?: string,
    productRating?: number,
    productURL?: string
    portfolio?: PortfolioInterface,
    amountSold?: number
    created?: Date
    modified?: Date
}