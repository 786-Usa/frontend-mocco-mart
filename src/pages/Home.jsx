
import React from "react";
import ProductCard from "../components/common/products/ProductCard";
import HeroSection from "../components/home/HeroSection";
import FlashSales from "../components/home/FlashSales";
import BestSelling from "../components/home/BestSelling";
import MusicExperienceBanner from "../components/home/MusicExperienceBanner";
import FeatureSection from "../components/home/FeatureSection";
import NewArrivalProducts from "../components/home/NewArrivalProducts";
import { useSelector } from "react-redux";
// import { useGetProductsQuery } from "../services/api/index.js";
const sampleProducts = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1656944227421-d0e8de487d9d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "HAVIT HV-G92 Playing shoes",
    price: "$120",
    oldPrice: "205",
    badge: "New",
    discount: "40",
    isWishlisted: "true",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop",
    title: "Sony WH-1000XM4 Headphones",
    price: "$299",
    oldPrice: "440",
    badge: "Hot",
    discount: "26",
    isWishlisted: "false",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80&auto=format&fit=crop",
    title: "RGB Liquid Apple Laptop",
    price: "$120",
    oldPrice: "160",
    badge: "Sale",
    discount: "10",
    isWishlisted: "true",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1752442534054-ef5b221c39a3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Gaming Mouse",
    price: "$59",
    oldPrice: "111",
    badge: "Limited",
    discount: "21",
    isWishlisted: "false",
  },
];

function Home() {
  // const { data } = useGetProductsQuery();

  // // Safe Products Array
  // const products = data?.products || [];

  // const sampleProducts = products.map((item) => ({
  //   id: item._id,
  //   title: item.name,
  //   image: item.image || "https://images.unsplash.com/photo-1752442534054-ef5b221c39a3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   name: item.name,  
  //   price: item.price,
  //   oldPrice: item.oldPrice || item.price + 500,
  // discount: item.discount || 30,
  // description: item.description || "No description available",
  // isWishlisted: false,
  // toggleWishlist: item.isWishlisted || false,
  // }));
  
  const user = useSelector((state) => state.auth.user);
  console.log("Authenticated User:", user);

  return (
    <div className="w-full h-full justify-center items-center flex flex-col gap-4 my-4">
      <HeroSection />

      <section className="w-full max-w-7xl px-5 py-8 space-y-8 sm:space-y-12">

        {/* 👉 Integrated API */}
        <FlashSales sampleProducts={sampleProducts} />

        {/* 👉 Integrated API */}
        <BestSelling sampleProducts={sampleProducts} />
      </section>

      <section className="w-full max-w-7xl my-10 bg-black text-white rounded-lg overflow-hidden">
        <MusicExperienceBanner />
      </section>

      <section className="w-full max-w-7xl px-5 py-8 space-y-8 sm:space-y-12">
        <BestSelling sampleProducts={sampleProducts} />
      </section>

      <section className="w-full max-w-7xl py-10 space-y-8">
        <NewArrivalProducts />
      </section>

      <section className="w-full max-w-7xl py-4 sm:py-10 md:py-20">
        <FeatureSection />
      </section>
    </div>
  );
}


export default Home;
