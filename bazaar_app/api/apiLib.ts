
// 'use client'

// import { CartInterface } from "@/app/types/cartInterface";
import { signinCustomContext } from "@/app/context/Context";
// import { getCookie } from "@/app/customer/login/page";
import { CartInterface } from "@/app/types/modelInter/cartInterface";
import { CustomersInterface } from "@/app/types/modelInter/customerInterface";
import { PortfolioInterface } from "@/app/types/modelInter/PortfolioInterface";
import { ProductInterface } from "@/app/types/modelInter/productInterface";
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";

// let localhostURL: string = "https://bazaar-load-1083711759.us-east-2.elb.amazonaws.com/api";
let localhostURL: string = "http://bazaar-load-1083711759.us-east-2.elb.amazonaws.com/api";

// localhostURL = "";

// if (typeof window !== 'undefined') {
//     localhostURL = `${window.location.protocol}//${window.location.host}/api`;
// }

export const baseURL: string = localhostURL;

// const {signinInfo} = signinCustomContext();

// export let CustomerId: string = "2";

// if (CustomerId === "2") {

//     async function funky() {
        
//         const coo = getCookie();

//         try {

//             if (coo !== null) {
//                 CustomerId = String(coo?.user.id);
//                 console.log("TESTINGSIIDNSF")
//             }
//         } catch (err: any) {
            
//             console.log("FAILEDINDNKNSDF")

//             throw new Error(err);
//         }
//     }
//     funky()
// }

export let universalCustomerId: string = "2";

export const setUniversalCustomerId = (id: string) => {
    universalCustomerId = id
}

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