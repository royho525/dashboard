import { Payment } from "@/app/payments/columns";
import axiosClient from "@/lib/apiClient";
import useSWR from "swr";

const fetcher = (url: string) => axiosClient.get(url).then((res) => res.data);

export const useOrders = () => {
  const { data, error, isLoading, mutate } = useSWR<Payment[]>(
    "/payments",
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    },
  );

  return {
    orders: data || [],
    isLoading,
    isError: error,
    mutate,
  };
};
