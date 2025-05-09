import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { SalesAgent } from './agents/SalesAgent';
import { InventoryAgent } from './agents/InventoryAgent';
import { MarketingAgent } from './agents/MarketingAgent';
import { MetricsWidget } from './widgets/MetricsWidget';
import { MiniAppWidget } from './widgets/MiniAppWidget';
import { WalletWidget } from './widgets/WalletWidget';
export function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const renderContent = () => {
    switch (activeTab) {
      case 'sales':
        return <SalesAgent />;
      case 'inventory':
        return <InventoryAgent />;
      case 'marketing':
        return <MarketingAgent />;
      default:
        return <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            <MetricsWidget />
            <MiniAppWidget />
            <WalletWidget />
          </div>;
    }
  };
  return <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-gray-50">
          {renderContent()}
        </main>
      </div>
    </div>;
}