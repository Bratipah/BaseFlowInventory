import React from 'react';
import { Bell, Search } from 'lucide-react';
export function Header() {
  return <header className="bg-white border-b border-gray-200 py-4 px-6">
      <div className="flex items-center justify-between">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div className="flex items-center space-x-4">
          <button className="relative p-2 rounded-full hover:bg-gray-100">
            <Bell size={20} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100">
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"></div>
            <span className="text-sm font-medium text-gray-700">0.05 ETH</span>
          </button>
        </div>
      </div>
    </header>;
}