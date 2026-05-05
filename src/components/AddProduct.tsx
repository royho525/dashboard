"use client";

import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";
import { useState } from "react";
import { useProductStore } from "@/stores/use-product-store";
import { toast } from "sonner";
import axiosClient from "@/lib/apiClient";
import { UploadButton } from "@/lib/uploadthing";
import { X, ImagePlus } from "lucide-react";
import Image from "next/image";

const categories = [
  "T-shirts",
  "Shoes",
  "Accessories",
  "Bags",
  "Dresses",
  "Jackets",
  "Gloves",
] as const;

const colors = [
  "blue",
  "green",
  "red",
  "yellow",
  "purple",
  "orange",
  "pink",
  "brown",
  "gray",
  "black",
  "white",
] as const;

const sizes = [
  "xs",
  "s",
  "m",
  "l",
  "xl",
  "xxl",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
] as const;

const formSchema = z.object({
  name: z.string().min(2, { message: "Product name is required!" }),
  shortDescription: z
    .string()
    .min(1, { message: "Short description is required!" })
    .max(60),
  description: z.string().min(1, { message: "Description is required!" }),
  price: z.number().min(1, { message: "Price is required!" }),
  category: z.enum(categories, { message: "Category is required!" }),
  colors: z
    .array(z.enum(colors))
    .min(1, { message: "At least one color is required!" }),
  sizes: z
    .array(z.enum(sizes))
    .min(1, { message: "At least one size is required!" }),
  image: z.record(z.enum(colors), z.string()).optional(),
});

const AddProduct = () => {
  const [open, setOpen] = useState(false);
  const addProduct = useProductStore((state) => state.addProduct);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      shortDescription: "",
      description: "",
      price: 0,
      category: undefined,
      colors: [],
      sizes: [],
      image: {},
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      // Lưu ý: Tùy vào API của bạn, bạn có thể cần format lại data (ví dụ mapping categoryId)
      // Ở đây tôi giả định logic tương tự AddUser
      const response = await axiosClient.post("/products", values);
      const serverProduct = response.data.data;
      addProduct(serverProduct);
      toast.success(`Product ${serverProduct.name} added successfully!`);

      form.reset();
      setOpen(false);
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Error adding product!";
      toast.error(errorMsg);
    }
  }

  return (
    <SheetContent>
      <ScrollArea className="h-screen">
        <SheetHeader>
          <SheetTitle className="mb-4">Add Product</SheetTitle>
          <SheetDescription asChild>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormDescription>Enter the product name.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="shortDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Short Description</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormDescription>
                        Enter the short description of the product.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} />
                      </FormControl>
                      <FormDescription>
                        Enter the description of the product.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                        />
                      </FormControl>
                      <FormDescription>
                        Enter the price of the product.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <FormControl>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormDescription>
                        Enter the category of the product.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="sizes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sizes</FormLabel>
                      <FormControl>
                        <div className="grid grid-cols-3 gap-4 my-2">
                          {sizes.map((size) => (
                            <div className="flex items-center gap-2" key={size}>
                              <Checkbox
                                id={size}
                                checked={field.value?.includes(size)}
                                onCheckedChange={(checked) => {
                                  const currentValues = field.value || [];
                                  if (checked) {
                                    field.onChange([...currentValues, size]);
                                  } else {
                                    field.onChange(
                                      currentValues.filter(
                                        (value) => value !== size,
                                      ),
                                    );
                                  }
                                }}
                              />
                              <label className="text-xs" htmlFor={size}>
                                {size}{" "}
                              </label>
                            </div>
                          ))}
                        </div>
                      </FormControl>
                      <FormDescription>
                        Select the available sizes for the product.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="colors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Colors</FormLabel>
                      <FormControl>
                        <div className="space-y-4">
                          <div className="grid grid-cols-3 gap-4 my-2">
                            {colors.map((color) => (
                              <div
                                className="flex items-center gap-2"
                                key={color}
                              >
                                <Checkbox
                                  id={color}
                                  checked={field.value?.includes(color)}
                                  onCheckedChange={(checked) => {
                                    const currentValues = field.value || [];
                                    if (checked) {
                                      field.onChange([...currentValues, color]);
                                    } else {
                                      field.onChange(
                                        currentValues.filter(
                                          (value) => value !== color,
                                        ),
                                      );
                                    }
                                  }}
                                />
                                <label
                                  className="text-xs flex items-center gap-2"
                                  htmlFor={color}
                                >
                                  <div
                                    className="w-2 h-2 rounded-full border border-gray-300 mr-2"
                                    style={{ backgroundColor: color }}
                                  />
                                  {color}
                                </label>
                              </div>
                            ))}
                          </div>
                          {field.value && field.value.length > 0 && (
                            <div className="mt-8 space-y-4">
                              <p className="text-sm font-medium">
                                Upload images for each color:
                              </p>
                              <div className="grid grid-cols-1 gap-4">
                                {field.value.map((color) => {
                                  const images = form.watch("image") || {};
                                  const imageUrl = images[color];

                                  return (
                                    <div
                                      key={color}
                                      className="flex flex-col gap-3 p-4 border rounded-xl bg-muted/30"
                                    >
                                      <div className="flex items-center gap-2">
                                        <div
                                          className="w-3 h-3 rounded-full border border-border"
                                          style={{ backgroundColor: color }}
                                        />
                                        <span className="text-sm font-semibold capitalize">
                                          {color}
                                        </span>
                                      </div>

                                      <div className="flex items-center gap-4">
                                        {imageUrl ? (
                                          <div className="relative group w-24 h-24">
                                            <Image
                                              src={imageUrl}
                                              alt={color}
                                              fill
                                              className="object-cover rounded-lg border bg-white"
                                            />
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const currentImages = {
                                                  ...form.getValues("image"),
                                                };
                                                delete currentImages[
                                                  color as keyof typeof currentImages
                                                ];
                                                form.setValue(
                                                  "image",
                                                  currentImages,
                                                );
                                              }}
                                              className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                                            >
                                              <X size={14} />
                                            </button>
                                          </div>
                                        ) : (
                                          <div className="flex-1">
                                            <UploadButton
                                              endpoint="imageUploader"
                                              appearance={{
                                                button:
                                                  "ut-ready:bg-primary ut-uploading:cursor-not-allowed rounded-md bg-primary/90 text-sm px-4 py-2 w-full max-w-[120px]",
                                                allowedContent: "hidden",
                                              }}
                                              content={{
                                                button({ ready, isUploading }) {
                                                  if (isUploading)
                                                    return "Uploading...";
                                                  if (ready)
                                                    return (
                                                      <div className="flex items-center gap-2">
                                                        <ImagePlus size={16} />
                                                        <span>Upload</span>
                                                      </div>
                                                    );
                                                  return "Loading...";
                                                },
                                              }}
                                              onClientUploadComplete={(res) => {
                                                const url = res[0].ufsUrl;
                                                const currentImages =
                                                  form.getValues("image") || {};
                                                form.setValue("image", {
                                                  ...currentImages,
                                                  [color]: url,
                                                });
                                                toast.success(
                                                  `Uploaded image for ${color}`,
                                                );
                                              }}
                                              onUploadError={(error: Error) => {
                                                toast.error(
                                                  `Error: ${error.message}`,
                                                );
                                              }}
                                            />
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormDescription>
                        Select the available colors for the product.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full cursor-pointer">
                  Submit
                </Button>
              </form>
            </Form>
          </SheetDescription>
        </SheetHeader>
      </ScrollArea>
    </SheetContent>
  );
};

export default AddProduct;
