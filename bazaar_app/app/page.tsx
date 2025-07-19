"use client"

import React, {useEffect, useState} from "react";

import FeatureBanner from "./components/FeatureBanner";
import Footer from "./components/Footer";
import Listings from "./components/Listings";
import NavBar from "./components/NavBar";
import SubNavBar from "./components/SubNavBar";
import { ListingsInterface } from "./types/listingsInterface";


const Home: React.FC = () => {

  const [listings, setListings] = useState<ListingsInterface[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
      const fetchItems = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/products');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data: ListingsInterface[] = await response.json();
            setListings(data._embedded.products);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
      };
      fetchItems();
  }, []);
  
  if (loading) return <p>Loading items...</p>;
  if (error) return <p>Error: {error}</p>;

  return (

    <div className="font-sans flex-col items-center justify-items-center min-h-screen sm:p-2">
      <main className="w-full flex flex-col items-center justify-between min-h-screen">

        <NavBar />

        <SubNavBar />

        <div className="w-11/12 mt-6">
        
          <FeatureBanner props={"temp"} />

          <div className="bg-background">

            <Listings props={listings}/>

            <Listings props={listings}/>

            <Listings props={listings}/>

          </div>

        </div>

        <Footer />

      </main>
    </div>
  );
}

export default Home;