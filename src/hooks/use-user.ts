import useSWR from "swr";
import apiClient from "@/lib/apiClient";
import { User } from "@/app/users/columns";

// Hàm fetcher để SWR sử dụng
const fetcher = (url: string) => apiClient.get(url).then((res) => res.data);

export function useUsers() {
  const { data, error, isLoading, mutate } = useSWR<User[]>("/users", fetcher, {
    revalidateOnFocus: false, // Tùy chọn: không load lại khi chuyển tab
    dedupingInterval: 5000, // Tránh gọi API quá nhiều lần trong 5 giây
  });

  return {
    users: data || [],
    isLoading,
    isError: error,
    mutate, // Hàm này dùng để cập nhật lại dữ liệu ngay lập tức (refresh)
  };
}
