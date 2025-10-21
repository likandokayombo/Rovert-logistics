import OrdersLineChart from "@/components/Charts/OrdersLineChart";
import OrdersBarChart from "@/components/Charts/OrdersBarChart";
import ProductInfo from "@/components/ProductInfo";

export default function AdminDashboard() {
  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Admin Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <OrdersLineChart />
        <OrdersBarChart />
      </div>
      <ProductInfo productName={""} orderId={""} price={0} fuelType={""} createdAt={""} estimatedDelivery={""} initiatedBy={""} status={"In Transit"} />
    </div>
  );
}
