import { universalCustomerId } from "@/api/apiLib";
import CustomerNav from "../navigation/CustomerNav";
import { VendorInterface } from "@/app/types/modelInter/vendorInterface";


export default async function VendorInfo() {

    const uniCustId: string = universalCustomerId;
    const res = await fetch(`http://localhost:8080/api/vendor/getvendor?id=${uniCustId}`);
    const vendor: VendorInterface = await res.json();

    console.log("Vendor", vendor);

    if (vendor.shopName == null) {
        return (
            <div className="w-full flex-col justify-items-center mt-8">
                <CustomerNav />
                <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">
                    <div className="w-max py-8 px-6 bg-[var(--background_highlight)] shadow-md">
                        <h1 className="py-2 text-2xl">No account</h1>
                    </div>
                </div>
            </div>
        )
    } else {
        return (
            <div className="w-full flex-col justify-items-center mt-8">
            
                <CustomerNav />

                <div className="w-max m-8 p-8 border rounded-md border-gray-100 bg-[var(--background_highlight)] shadow-sm">

                    <div className="w-max py-8 px-6 bg-[var(--background_highlight)] shadow-md">

                        <h1 className="py-2 text-2xl">Account Info: {vendor.shopName}</h1>

                    </div>
                </div>
            </div>
        )
    }
}