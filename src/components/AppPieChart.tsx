"use client";

import { Label, Pie, PieChart } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "./ui/chart";

import { TrendingUp } from "lucide-react";

const chartConfig = {
  sales: {
    label: "Sales",
  },
  shirts: {
    label: "Shirts",
    color: "var(--chart-1)",
  },
  pants: {
    label: "Pants",
    color: "var(--chart-2)",
  },
  dresses: {
    label: "Dresses",
    color: "var(--chart-3)",
  },
  jackets: {
    label: "Jackets",
    color: "var(--chart-4)",
  },
  accessories: {
    label: "Accessories",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

const defaultChartData = [
  { product: "shirts", total: 320, fill: "var(--color-shirts)" },
  { product: "pants", total: 280, fill: "var(--color-pants)" },
  { product: "dresses", total: 200, fill: "var(--color-dresses)" },
  { product: "jackets", total: 250, fill: "var(--color-jackets)" },
  { product: "accessories", total: 150, fill: "var(--color-accessories)" },
];

interface AppPieChartProps {
  data?: Array<{ product: string; total: number; fill: string }>;

  title?: string;

  totalLabel?: string;

  trendText?: string;

  description?: string;
}

const AppPieChart = ({
  data = defaultChartData,

  title = "Clothing Sales",

  totalLabel = "Sales",

  trendText = "Trending up by 8.3% this month",

  description = "Showing total sales by clothing category",
}: AppPieChartProps) => {
  // If you don't use React compiler use useMemo hook to improve performance

  const totalVisitors = data.reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">{title}</h1>

      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-[250px]"
      >
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />

          <Pie
            data={data}
            dataKey="total"
            nameKey="product"
            innerRadius={60}
            strokeWidth={5}
          >
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-3xl font-bold"
                      >
                        {totalVisitors.toLocaleString()}
                      </tspan>

                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 24}
                        className="fill-muted-foreground"
                      >
                        {totalLabel}
                      </tspan>
                    </text>
                  );
                }
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>

      <div className="mt-4 flex flex-col gap-2 items-center">
        <div className="flex items-center gap-2 font-medium leading-none">
          {trendText} <TrendingUp className="h-4 w-4 text-green-500" />
        </div>

        <div className="leading-none text-muted-foreground">{description}</div>
      </div>
    </div>
  );
};

export default AppPieChart;
