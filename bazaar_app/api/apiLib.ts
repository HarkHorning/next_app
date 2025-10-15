
// import { CartInterface } from "@/app/types/cartInterface";
import { CartInterface } from "@/app/types/modelInter/cartInterface";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { PortfolioInterface } from "@/app/types/modelInter/PortfolioInterface";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";
import { ResponseCookies } from "next/dist/compiled/@edge-runtime/cookies";
// import { cookies } from "next/headers";
// import {SignJWT, jwtVerify} from 'jose';


export const baseURL: string = "http://localhost:8080/api";

export const universalCustomerId: string = "2";

// const secretKey = "Secret"; // make env
// const key = new TextEncoder().encode(secretKey);
// const algorithStr: string = 'HS256';

// export async function encryptCookie(payload: any) {
//     return await new SignJWT(payload)
//     .setProtectedHeader({ alg: algorithStr})
//     .setIssuedAt()
//     .setExpirationTime('10 seconds from now')
//     .sign(key);
// }

// export async function decryptCookie(input: string) {
//     const {payload} = await jwtVerify(input, key, { algorithms: [algorithStr],});
//     return payload;
// }

// export async function setAuthCookies(formData: FormData) {

//     const user = {
//         // id: formData.get('id'),
//         id: "2",
//         // username: formData.get('username')
//     };
//     const expires: Date = new Date(Date.now() + 10 * 1000);
//     const session = {user, expires};

//     (await cookies()).set('session', session, {expires, httpOnly: true})
// }

export async function userInfo(id: string): Promise<CustomersInterface> {

    let customer: CustomersInterface = {};

    try {

        const res = await fetch(`${baseURL}/customer/self?id=${id}`);
            // if (!res.ok) {
            //     throw new Error(`HTTP error! status: ${res.status}`)
            // }
        customer = await res.json();

    } catch (error) {
        console.log("ERROR for function userInfo: ", error);
    }
    
    return customer;
}

export async function userCart(id: string): Promise<CartInterface> {

    let cart: CartInterface = {};

    try {

        const res = await fetch(`${baseURL}/cart/cartbyuserid?id=${id}`);

        cart = await res.json();

    } catch (error) {
        console.log("ERROR for function userCart: ", error);
    }

    return cart;
}

export async function vendorOb(): Promise<VendorInterface | null> {

    let vendor: VendorInterface;

    try {

        const res = await fetch(`${baseURL}/vendor/getvendor?id=${universalCustomerId}`);

        vendor = await res.json();

        return vendor;

    } catch (error) {
        console.log("ERROR for function vendorOb: ", error);
    }

    return null;
}

export async function getPortfolioById(id : number) {

    let portfolio: PortfolioInterface;

    try {

        const res = await fetch(`${baseURL}/portfolio/getportfolio?id=${id}`);

        portfolio = await res.json()

        return portfolio;

    } catch (error) {
        console.log("ERROR for function getPortfolioById: ", error);
    }
    
}

export async function getProduct(id: string | null) {
    
    let product: ProductInterface;

    try {

        const res = await fetch(`${baseURL}/product/getbyid?id=${id}`);

        product = await res.json();

        return product;

    } catch (error) {
        console.log("ERROR for function getProduct: ", error);
    }

}