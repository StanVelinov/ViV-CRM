import React, { useState, useEffect } from 'react';
import { Customer } from '../types';
import { Modal } from './Modal';

interface EditCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateCustomer: (customer: Customer) => void;
  customer: Customer | null;
}

export const EditCustomerModal: React.FC<EditCustomerModalProps> = ({ isOpen, onClose, onUpdateCustomer, customer }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [comments, setComments] = useState('');
  const [agreements, setAgreements] = useState('');

  useEffect(() => {
    if (customer && isOpen) {
      setName(customer.name);
      setEmail(customer.email);
      setPhone(customer.phone);
      setCompany(customer.company);
      setCity(customer.city);
      setAddress(customer.address);
      setComments(customer.comments);
      setAgreements(customer.agreements);
    }
  }, [customer, isOpen]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer) return;

    if (!name || !company) {
        alert("Company and Contact Person are required.");
        return;
    }
    onUpdateCustomer({ 
        ...customer,
        name, 
        email, 
        phone, 
        company, 
        city, 
        address, 
        comments, 
        agreements 
    });
    onClose();
  };
  
  if (!customer) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Customer">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="edit-company" className="block text-sm font-medium text-slate-300">Company</label>
            <input type="text" id="edit-company" value={company} onChange={(e) => setCompany(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="edit-name" className="block text-sm font-medium text-slate-300">Contact Person</label>
            <input type="text" id="edit-name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="edit-email" className="block text-sm font-medium text-slate-300">Email</label>
            <input type="email" id="edit-email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="edit-phone" className="block text-sm font-medium text-slate-300">Phone</label>
            <input type="tel" id="edit-phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
           <div>
            <label htmlFor="edit-city" className="block text-sm font-medium text-slate-300">City</label>
            <input type="text" id="edit-city" value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="edit-address" className="block text-sm font-medium text-slate-300">Address</label>
            <input type="text" id="edit-address" value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
        </div>
        <div>
          <label htmlFor="edit-comments" className="block text-sm font-medium text-slate-300">Comments</label>
          <textarea id="edit-comments" value={comments} onChange={(e) => setComments(e.target.value)} rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
        </div>
        <div>
          <label htmlFor="edit-agreements" className="block text-sm font-medium text-slate-300">Additional Agreements</label>
          <textarea id="edit-agreements" value={agreements} onChange={(e) => setAgreements(e.target.value)} rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-800 transition-colors">Cancel</button>
          <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-800 transition-colors">Save Changes</button>
        </div>
      </form>
    </Modal>
  );
};
