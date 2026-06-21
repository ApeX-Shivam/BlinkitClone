import React from "react";
import ProductCard from "./ProductCard";

export default function TopProducts() {
    return (
        <div>
            <h3 className="text-2xl font-bold mb-4">Top Products</h3>
            <ProductCard />
        </div>
    );
}