import React, { useRef, useState, useMemo } from 'react';
import { Customer } from '../types';
import { PlusIcon, UserGroupIcon, UploadIcon, MagnifyingGlassIcon, LogoutIcon } from './icons';

interface CustomerListProps {
  customers: Customer[];
  selectedCustomerId: string | null;
  currentUser: string;
  onSelectCustomer: (id: string) => void;
  onAddCustomerClick: () => void;
  onImportCustomers: (file: File) => void;
  onLogout: () => void;
}

const CustomerListItem: React.FC<{customer: Customer, isSelected: boolean, onSelect: () => void}> = ({customer, isSelected, onSelect}) => {
    return (
        <li
            onClick={onSelect}
            className={`cursor-pointer p-4 rounded-lg transition-colors ${
              isSelected ? 'bg-indigo-600' : 'hover:bg-slate-700'
            }`}
        >
            <p className="font-semibold text-white truncate">{customer.company}</p>
            <p className="text-sm text-slate-400 truncate">{customer.name}</p>
        </li>
    );
}

export const CustomerList: React.FC<CustomerListProps> = ({ customers, selectedCustomerId, currentUser, onSelectCustomer, onAddCustomerClick, onImportCustomers, onLogout }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImportCustomers(file);
      // Reset file input so the same file can be uploaded again
      event.target.value = '';
    }
  };

  const filteredCustomers = useMemo(() => {
    if (!searchQuery) {
      return customers;
    }
    return customers.filter(customer =>
      customer.company.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [customers, searchQuery]);

  return (
    <div className="w-full md:w-1/3 lg:w-1/4 h-screen bg-slate-800 p-4 border-r border-slate-700 flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
            <UserGroupIcon/> Customers
        </h2>
        <div className="flex items-center gap-2">
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept=".csv"
            />
             <button
              onClick={handleImportClick}
              className="p-2 rounded-full bg-slate-700 hover:bg-slate-600 text-white transition-transform duration-200 hover:scale-110"
              aria-label="Import customers"
              title="Import Customers from CSV"
            >
              <UploadIcon className="w-5 h-5" />
            </button>
            <button
              onClick={onAddCustomerClick}
              className="p-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white transition-transform duration-200 hover:scale-110"
              aria-label="Add new customer"
              title="Add New Customer"
            >
              <PlusIcon className="w-5 h-5" />
            </button>
        </div>
      </div>

      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search by company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
      </div>
      
      <div className="flex-grow overflow-y-auto pr-2">
        {customers.length > 0 ? (
          filteredCustomers.length > 0 ? (
            <ul className="space-y-2">
              {filteredCustomers.map((customer) => (
                  <CustomerListItem 
                      key={customer.id} 
                      customer={customer} 
                      isSelected={customer.id === selectedCustomerId} 
                      onSelect={() => onSelectCustomer(customer.id)}
                  />
              ))}
            </ul>
          ) : (
            <div className="text-center text-slate-500 mt-10">
              <p>No customers found for "{searchQuery}".</p>
            </div>
          )
        ) : (
            <div className="text-center text-slate-500 mt-10 space-y-4">
                <p>No customers yet.</p>
                <p className="text-sm">Click the <PlusIcon className="inline w-4 h-4"/> button to add one, or use the <UploadIcon className="inline w-4 h-4"/> button to import from a CSV file.</p>
            </div>
        )}
      </div>
       <div className="flex-shrink-0 pt-4 mt-4 border-t border-slate-700 flex justify-between items-center">
        <div>
            <p className="text-sm font-semibold text-white">{currentUser}</p>
            <p className="text-xs text-slate-400">Logged In</p>
        </div>
        <button 
            onClick={onLogout}
            className="p-2 text-slate-400 hover:text-white bg-slate-700 hover:bg-slate-600 rounded-md transition-colors"
            title="Logout"
        >
            <LogoutIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
