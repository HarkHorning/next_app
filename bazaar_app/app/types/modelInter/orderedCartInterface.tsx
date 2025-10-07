import { ProductInterface } from "./productInterface";

export interface OrderedCartInterface {
    id?: number,
    orderTrackingNumber?: string,
    status?: string,
    customer?: string,
    orderedCartItems?: ProductInterface[],
    catagory?: string,
}