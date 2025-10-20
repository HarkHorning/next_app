import { ProductInterface } from "./productInterface"
import { VendorInterface } from "./vendorInterface"

export interface PortfolioInterface {
    id?: number
    portfolioName?: string
    created?: Date
    modified?: Date
    products?: ProductInterface[]
    vendor?: VendorInterface
}