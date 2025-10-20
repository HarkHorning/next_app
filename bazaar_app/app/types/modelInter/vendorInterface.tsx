import { CustomersInterface } from "./customerInterface"

export interface VendorInterface {
    id?: number
    customer: CustomersInterface
    shopName?: string
    description?: string
    email?: string
    phone?: string
    avatarURL?: string
    published?: boolean
    created?: Date
    modified?: Date
}