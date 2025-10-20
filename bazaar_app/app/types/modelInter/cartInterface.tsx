
import { CartItemInterface } from "./cartItemInterface";

export interface CartInterface {
    id?: number,
    orderTrackingNumber?: string,
    status?: string,
    customer?: string,
    cartItems?: CartItemInterface[],
    catagory?: string,
} 