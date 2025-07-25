
"use client";

import CardExpenseSummary from "./CardExpensesSummary";
import CardPopularProducts from "./CardPopularProducts";
import CardPurchaseSummary from "./CardPurchaseSummary";
import CardSalesSummary from "./CardSalesSummary";

const Dashboard = () => {
  return (
    <div className="h-screen overflow-hidden p-4 box-border">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 h-full">
        {/* Column 1: Popular Products */}
        <div className="h-full">
          <CardPopularProducts />
        </div>

        {/* Column 2: Sales Summary */}
        <div className="h-full">
          <CardSalesSummary />
        </div>

        {/* Column 3: Purchase Summary + Expense Summary */}
        <div className="flex flex-col gap-4 h-full">
          <div className="flex-[1]">
            <CardPurchaseSummary />
          </div>
          <div className="flex-[1]">
            <CardExpenseSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
