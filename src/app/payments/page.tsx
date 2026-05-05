"use client";
import { useState, useEffect } from "react";
import { Payment, columns } from "./columns";
import { DataTable } from "./data-table";
import apiClient from "@/lib/apiClient";
import { useOrders } from "@/hooks/use-order";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

// const getData = async (): Promise<Payment[]> => {
//   return [
//     {
//       id: "728ed521",
//       amount: 134,
//       status: "pending",
//       fullname: "John Doe",
//       userId: "1",
//       email: "johndoe@gmail.com",
//     },
//     {
//       id: "728ed522",
//       amount: 124,
//       status: "success",
//       fullname: "Jane Doe",
//       userId: "2",
//       email: "janedoe@gmail.com",
//     },
//     {
//       id: "728ed523",
//       amount: 167,
//       status: "success",
//       fullname: "Mike Gallo",
//       userId: "3",
//       email: "mikegalloway@gmail.com",
//     },
//     {
//       id: "728ed524",
//       amount: 156,
//       status: "failed",
//       fullname: "Minerva Robinson",
//       userId: "4",
//       email: "minerbarobinson@gmail.com",
//     },
//     {
//       id: "728ed525",
//       amount: 145,
//       status: "success",
//       fullname: "Mable Clayton",
//       userId: "5",
//       email: "mableclayton@gmail.com",
//     },
//     {
//       id: "728ed526",
//       amount: 189,
//       status: "pending",
//       fullname: "Nathan McDaniel",
//       userId: "6",
//       email: "nathanmcdaniel@gmail.com",
//     },
//     {
//       id: "728ed527",
//       amount: 178,
//       status: "success",
//       fullname: "Myrtie Lamb",
//       userId: "7",
//       email: "myrtielamb@gmail.com",
//     },
//     {
//       id: "728ed528",
//       amount: 190,
//       status: "success",
//       fullname: "Leona Bryant",
//       userId: "8",
//       email: "leonabryant@gmail.com",
//     },
//     {
//       id: "728ed529",
//       amount: 134,
//       status: "failed",
//       fullname: "Aaron Willis",
//       userId: "9",
//       email: "aaronwillis@gmail.com",
//     },
//     {
//       id: "728ed52a",
//       amount: 543,
//       status: "success",
//       fullname: "Joel Keller",
//       userId: "10",
//       email: "joelkeller@gmail.com",
//     },
//     {
//       id: "728ed52b",
//       amount: 234,
//       status: "pending",
//       fullname: "Daniel Ellis",
//       userId: "11",
//       email: "danielellis@gmail.com",
//     },
//     {
//       id: "728ed52c",
//       amount: 345,
//       status: "success",
//       fullname: "Gordon Kennedy",
//       userId: "12",
//       email: "gordonkennedy@gmail.com",
//     },
//     {
//       id: "728ed52d",
//       amount: 335,
//       status: "failed",
//       fullname: "Emily Hoffman",
//       userId: "13",
//       email: "emilyhoffman@gmail.com",
//     },
//     {
//       id: "728ed52e",
//       amount: 664,
//       status: "pending",
//       fullname: "Jeffery Garrett",
//       userId: "14",
//       email: "jefferygarrett@gmail.com",
//     },
//     {
//       id: "728ed52f",
//       amount: 332,
//       status: "success",
//       fullname: "Ralph Baker",
//       userId: "15",
//       email: "ralphbaker@gmail.com",
//     },
//     {
//       id: "728ed52g",
//       amount: 413,
//       status: "failed",
//       fullname: "Seth Fields",
//       userId: "16",
//       email: "sethfields@gmail.com",
//     },
//     {
//       id: "728ed52h",
//       amount: 345,
//       status: "pending",
//       fullname: "Julia Webb",
//       userId: "17",
//       email: "juliawebb@gmail.com",
//     },
//     {
//       id: "728ed52i",
//       amount: 754,
//       status: "success",
//       fullname: "Gary Banks",
//       userId: "18",
//       email: "garybanks@gmail.com",
//     },
//     {
//       id: "728ed52j",
//       amount: 643,
//       status: "failed",
//       fullname: "Flora Chambers",
//       userId: "19",
//       email: "florachambers@gmail.com",
//     },
//     {
//       id: "728ed52k",
//       amount: 543,
//       status: "pending",
//       fullname: "Steve Hanson",
//       userId: "20",
//       email: "stevehanson@gmail.com",
//     },
//     {
//       id: "728ed52l",
//       amount: 324,
//       status: "success",
//       fullname: "Lola Robinson",
//       userId: "21",
//       email: "lolarobinson@gmail.com",
//     },
//     {
//       id: "728ed52m",
//       amount: 123,
//       status: "pending",
//       fullname: "Ethel Waters",
//       userId: "22",
//       email: "ethelwaters@gmail.com",
//     },
//     {
//       id: "728ed52n",
//       amount: 422,
//       status: "failed",
//       fullname: "Grace Edwards",
//       userId: "23",
//       email: "graceedwards@gmail.com",
//     },
//     {
//       id: "728ed52o",
//       amount: 712,
//       status: "success",
//       fullname: "Sallie Wong",
//       userId: "24",
//       email: "salliewong@gmail.com",
//     },
//     {
//       id: "728ed52p",
//       amount: 360,
//       status: "success",
//       fullname: "Bryan Gutierrez",
//       userId: "25",
//       email: "bryangutierrez@gmail.com",
//     },
//     {
//       id: "728ed52q",
//       amount: 454,
//       status: "pending",
//       fullname: "Erik Rice",
//       userId: "26",
//       email: "erikrice@gmail.com",
//     },
//     {
//       id: "728ed52r",
//       amount: 382,
//       status: "success",
//       fullname: "Jordan Atkins",
//       userId: "27",
//       email: "jordanatkins@gmail.com",
//     },
//     {
//       id: "728ed52s",
//       amount: 328,
//       status: "failed",
//       fullname: "Bill Brewer",
//       userId: "28",
//       email: "billbrewer@gmail.com",
//     },
//     {
//       id: "728ed52t",
//       amount: 250,
//       status: "success",
//       fullname: "Edwin Morris",
//       userId: "29",
//       email: "edwinmorris@gmail.com",
//     },
//     {
//       id: "728ed52u",
//       amount: 658,
//       status: "success",
//       fullname: "Harold Becker",
//       userId: "30",
//       email: "haroldbecker@gmail.com",
//     },
//     {
//       id: "728ed52v",
//       amount: 691,
//       status: "success",
//       fullname: "Hannah Rodriguez",
//       userId: "31",
//       email: "hannahrodriguez@gmail.com",
//     },
//     {
//       id: "728ed52w",
//       amount: 969,
//       status: "success",
//       fullname: "Zachary Beck",
//       userId: "32",
//       email: "zacharybeck@gmail.com",
//     },
//     {
//       id: "728ed52x",
//       amount: 617,
//       status: "failed",
//       fullname: "Frances Potter",
//       userId: "33",
//       email: "francespotter@gmail.com",
//     },
//     {
//       id: "728ed52y",
//       amount: 173,
//       status: "success",
//       fullname: "Raymond Murray",
//       userId: "34",
//       email: "raymondmurray@gmail.com",
//     },
//     {
//       id: "728ed52z",
//       amount: 843,
//       status: "success",
//       fullname: "Adam Sherman",
//       userId: "35",
//       email: "adamsherman@gmail.com",
//     },
//     {
//       id: "728ed521f",
//       amount: 914,
//       status: "pending",
//       fullname: "Anne Cruz",
//       userId: "36",
//       email: "annecruz@gmail.com",
//     },
//   ];
// };

// const getData = async (): Promise<Payment[]> => {
//   const response = await apiClient.get("/payments");
//   return response.data;
// };

const PaymentsPage = () => {
  // const [payments, setPayments] = useState<Payment[]>([]);

  // useEffect(() => {
  //   getData().then(setPayments);
  // }, []);

  // const handleDeletePayments = (id: string[]) => {
  //   const filteredPayments = payments.filter(
  //     (payment) => !id.includes(payment.id),
  //   );
  //   setPayments(filteredPayments);
  //   console.log("Deleted payments with IDs:", id);
  // };
  const { orders, isLoading, isError, mutate } = useOrders();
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
  const handleDeletePayments = async (id: string[]) => {
    const filteredPayments = orders.filter(
      (order) => !id.includes(String(order.id)),
    );
    mutate(filteredPayments, false);
    try {
      await apiClient.delete("/payments", { data: { ids: id } });
      mutate();
      toast.success("Payments deleted successfully");
    } catch (error) {
      mutate();
      toast.error("Failed to delete payments");
      console.log(error);
    }
  };
  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable
        columns={columns}
        data={orders}
        onDeletePayments={handleDeletePayments}
      />
    </div>
  );
};

export default PaymentsPage;
