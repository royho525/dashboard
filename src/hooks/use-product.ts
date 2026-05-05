import useSWR from "swr";
import apiClient from "@/lib/apiClient";
import { Product } from "@/app/products/columns";

const fetcher = (url: string) => apiClient.get(url).then((res) => res.data);

export function useProducts() {
  const { data, error, isLoading, mutate } = useSWR<Product[]>(
    "/products",
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    },
  );

  return {
    products: data || [],
    isLoading,
    isError: error,
    mutate,
  };
}
