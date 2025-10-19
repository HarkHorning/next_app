// "use client"

// import React, {useEffect, useState} from "react";
// import NavBar from "./NavBar";
// import Listings from "./Listings";
// import { ListingsInterface } from "../types/modelInter/listingsInterface";
// import FeatureBanner from "./FeatureBanner";
// import SubNavBar from "./SubNavBar";
// import Footer from "./header_footer/Footer";


// // const getListings = async () => {

// //     const baseURL = 'localhost:8080/api'
// //     const res = await fetch('localhost:8080/api/products');

// //     if (!res.ok) {
// //         throw new Error('Your error, sir');
// //     }

// //     return res.json;
// // }


// const DefaultLayout: React.FC = () => {

//     const [listings, setListings] = useState<ListingsInterface[]>([]);
//     const [loading, setLoading] = useState<boolean>(true);
//     const [error, setError] = useState<string | null>(null);
    
//     useEffect(() => {
//         const fetchItems = async () => {
//         try {
//             const response = await fetch('http://localhost:8080/api/products');
//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }
//             const data: ListingsInterface[] = await response.json();
//             setListings(data._embedded.products);
//         } catch (err: any) {
//             setError(err.message);
//         } finally {
//             setLoading(false);
//         }
//         };

//         fetchItems();
//     }, []);

    
//     if (loading) return <p>Loading items...</p>;
//     if (error) return <p>Error: {error}</p>;

//     return (
//         <div className="flex-col justify-items-center">

//             <NavBar />

//             <SubNavBar />

//             <div className="w-11/12">

//             <FeatureBanner props={"temp"} />

//             <Listings props={listings}/>

//             <Listings props={listings}/>

//             <Listings props={listings}/>

//             </div>

//             <Footer />

//         </div>
//     )
// }

// export default DefaultLayout;