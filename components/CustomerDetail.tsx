import React from 'react';
import { Customer, Meeting } from '../types';
import { MeetingList } from './MeetingList';
import { CalendarIcon, PencilIcon, TrashIcon, EnvelopeIcon, PhoneIcon, MapPinIcon, UserGroupIcon } from './icons';

interface CustomerDetailProps {
  customer: Customer | null;
  meetings: Meeting[];
  onEditCustomer: () => void;
  onDeleteCustomer: (id: string) => void;
  onAddMeeting: () => void;
  onEditMeeting: (meeting: Meeting) => void;
  onDeleteMeeting: (meetingId: string) => void;
}

export const CustomerDetail: React.FC<CustomerDetailProps> = ({ customer, meetings, onEditCustomer, onDeleteCustomer, onAddMeeting, onEditMeeting, onDeleteMeeting }) => {
  if (!customer) {
    return (
      <div className="flex-grow h-screen flex flex-col justify-center items-center text-slate-500 px-10 text-center">
          <UserGroupIcon className="w-24 h-24 mb-4 text-slate-600" />
          <h2 className="text-2xl">Select a customer</h2>
          <p>Choose a customer from the list to see their details, or switch to the Calendar tab to see all meetings.</p>
      </div>
    );
  }

  const customerMeetings = meetings.filter(m => m.customerId === customer.id);

  const DetailItem: React.FC<{icon: React.ReactNode, label: string, value?: string}> = ({icon, label, value}) => (
    value ? (
        <div className="flex items-start gap-3">
            <span className="text-slate-400 mt-1">{icon}</span>
            <div>
                <p className="text-sm text-slate-400">{label}</p>
                <p className="text-slate-200">{value}</p>
            </div>
        </div>
    ) : null
  );

  return (
    <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-4xl font-bold text-white">{customer.company}</h1>
                <p className="text-xl text-slate-400">{customer.name}</p>
            </div>
            <div className="flex items-center gap-3">
                <button onClick={onAddMeeting} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors">
                    <CalendarIcon className="w-5 h-5"/> Schedule Meeting
                </button>
                <button onClick={onEditCustomer} className="p-2 text-slate-400 hover:text-white bg-slate-700 hover:bg-slate-600 rounded-md transition-colors" title="Edit Customer">
                    <PencilIcon className="w-5 h-5"/>
                </button>
                <button onClick={() => onDeleteCustomer(customer.id)} className="p-2 text-slate-400 hover:text-white bg-slate-700 hover:bg-red-500/50 rounded-md transition-colors" title="Delete Customer">
                    <TrashIcon className="w-5 h-5"/>
                </button>
            </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold text-slate-200 mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <DetailItem icon={<EnvelopeIcon className="w-5 h-5"/>} label="Email" value={customer.email} />
               <DetailItem icon={<PhoneIcon className="w-5 h-5"/>} label="Phone" value={customer.phone} />
               <DetailItem icon={<MapPinIcon className="w-5 h-5"/>} label="City" value={customer.city} />
               <DetailItem icon={<MapPinIcon className="w-5 h-5"/>} label="Address" value={customer.address} />
            </div>
        </div>
        
        { (customer.comments || customer.agreements) &&
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {customer.comments && <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                    <h2 className="text-xl font-semibold text-slate-200 mb-4">Comments</h2>
                    <p className="text-slate-300 whitespace-pre-wrap">{customer.comments}</p>
                </div>}
                {customer.agreements && <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                    <h2 className="text-xl font-semibold text-slate-200 mb-4">Additional Agreements</h2>
                    <p className="text-slate-300 whitespace-pre-wrap">{customer.agreements}</p>
                </div>}
            </div>
        }

        <MeetingList meetings={customerMeetings} onEditMeeting={onEditMeeting} onDeleteMeeting={onDeleteMeeting} />
    </div>
  );
};
