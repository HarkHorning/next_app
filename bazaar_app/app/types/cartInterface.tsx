
import { ProductInterface } from "./productInterface";

export interface CartInterface {
    id?: number,
    orderTrackingNumber?: string,
    status?: string,
    customer?: string,
    cartItems?: ProductInterface[],
    catagory?: string,
} // need to work on this interface