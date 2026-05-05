"use client";
import { useState, useEffect } from "react";
import { Product, columns } from "./columns";
import { DataTable } from "./data-table";
import axiosClient from "@/lib/apiClient";
import { toast } from "sonner";
import { useProducts } from "@/hooks/use-product";
import { Skeleton } from "@/components/ui/skeleton";

// const getData = async (): Promise<Product[]> => {
//   return [
//     {
//       id: 1,
//       name: "Adidas CoreFit T-Shirt",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 39.9,
//       sizes: ["s", "m", "l", "xl", "xxl"],
//       colors: ["gray", "purple", "green"],
//       images: {
//         gray: "/products/1g.png",
//         purple: "/products/1p.png",
//         green: "/products/1gr.png",
//       },
//     },
//     {
//       id: 2,
//       name: "Puma Ultra Warm Zip",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 59.9,
//       sizes: ["s", "m", "l", "xl"],
//       colors: ["gray", "green"],
//       images: { gray: "/products/2g.png", green: "/products/2gr.png" },
//     },
//     {
//       id: 3,
//       name: "Nike Air Essentials Pullover",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 69.9,
//       sizes: ["s", "m", "l"],
//       colors: ["green", "blue", "black"],
//       images: {
//         green: "/products/3gr.png",
//         blue: "/products/3b.png",
//         black: "/products/3bl.png",
//       },
//     },
//     {
//       id: 4,
//       name: "Nike Dri Flex T-Shirt",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 29.9,
//       sizes: ["s", "m", "l"],
//       colors: ["white", "pink"],
//       images: { white: "/products/4w.png", pink: "/products/4p.png" },
//     },
//     {
//       id: 5,
//       name: "Under Armour StormFleece",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 49.9,
//       sizes: ["s", "m", "l"],
//       colors: ["red", "orange", "black"],
//       images: {
//         red: "/products/5r.png",
//         orange: "/products/5o.png",
//         black: "/products/5bl.png",
//       },
//     },
//     {
//       id: 6,
//       name: "Nike Air Max 270",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 59.9,
//       sizes: ["40", "42", "43", "44"],
//       colors: ["gray", "white"],
//       images: { gray: "/products/6g.png", white: "/products/6w.png" },
//     },
//     {
//       id: 7,
//       name: "Nike Ultraboost Pulse ",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 69.9,
//       sizes: ["40", "42", "43"],
//       colors: ["gray", "pink"],
//       images: { gray: "/products/7g.png", pink: "/products/7p.png" },
//     },
//     {
//       id: 8,
//       name: "Levi’s Classic Denim",
//       shortDescription:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       description:
//         "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//       price: 59.9,
//       sizes: ["s", "m", "l"],
//       colors: ["blue", "green"],
//       images: { blue: "/products/8b.png", green: "/products/8gr.png" },
//     },
//   ];
// };
// const getData = async (): Promise<Product[]> => {
//   const res = await axiosClient.get("/products");
//   return res.data;
// };
const ProductsPage = () => {
  const { products, isLoading, isError, mutate } = useProducts();
  if (isError)
    return (
      <div className="p-4 text-red-500">Có lỗi xảy ra khi tải dữ liệu.</div>
    );
  if (isLoading) {
    return (
      <div className="p-4 space-y-6">
        <Skeleton className="h-12 w-full rounded-md" />
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="flex items-center space-x-4 p-4 border rounded-lg"
            >
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
              <Skeleton className="h-4 w-[100px]" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  const handleDeleteProducts = async (ids: string[]) => {
    const filteredProducts = products.filter(
      (p) => !ids.includes(String(p.id)),
    );
    mutate(filteredProducts, false); // Cập nhật UI ngay lập tức (optimistic update)
    try {
      await axiosClient.delete("/products", { data: { ids } });
      mutate(); // Re-fetch để đảm bảo đồng bộ
      toast.success("Products deleted successfully!");
    } catch (error) {
      mutate(); // Hoàn tác nếu lỗi
      toast.error("Error deleting products!");
      console.error(error);
    }
  };
  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Products</h1>
      </div>
      <DataTable
        columns={columns}
        data={products}
        onDeleteProducts={handleDeleteProducts}
      />
    </div>
  );
};

export default ProductsPage;
