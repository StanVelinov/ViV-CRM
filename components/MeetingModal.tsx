import React, { useState, useEffect } from 'react';
import { Meeting, Customer } from '../types';
import { Modal } from './Modal';
import { CheckIcon } from './icons';

interface MeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveMeeting: (meeting: Omit<Meeting, 'id' | 'createdBy'> | Meeting) => void;
  customer: Customer | null;
  meetingToEdit: Meeting | null;
}

const meetingColors = [
    'bg-indigo-500', 
    'bg-sky-500', 
    'bg-emerald-500', 
    'bg-amber-500', 
    'bg-rose-500', 
    'bg-violet-500'
];

export const MeetingModal: React.FC<MeetingModalProps> = ({ isOpen, onClose, onSaveMeeting, customer, meetingToEdit }) => {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [startDate, setStartDate] = useState('');
  const [meetingStartTime, setMeetingStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [meetingEndTime, setMeetingEndTime] = useState('');
  const [report, setReport] = useState('');
  const [color, setColor] = useState(meetingColors[0]);

  const activeCustomer = meetingToEdit ? null : customer;

  useEffect(() => {
    if (isOpen) {
      const toISODateString = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };
      const toISOTimeString = (date: Date) => {
          const hours = String(date.getHours()).padStart(2, '0');
          const minutes = String(date.getMinutes()).padStart(2, '0');
          return `${hours}:${minutes}`;
      };

      if (meetingToEdit) {
        setTitle(meetingToEdit.title);
        setNotes(meetingToEdit.notes);

        const start = new Date(meetingToEdit.startTime);
        const end = new Date(meetingToEdit.endTime);

        setStartDate(toISODateString(start));
        setMeetingStartTime(toISOTimeString(start));
        setEndDate(toISODateString(end));
        setMeetingEndTime(toISOTimeString(end));

        setReport(meetingToEdit.report || '');
        setColor(meetingToEdit.color || meetingColors[0]);
      } else if (activeCustomer) {
        setTitle(`Meeting with ${activeCustomer.company}`);
        setNotes('');
        
        const now = new Date();
        const defaultStartDate = toISODateString(now);
        setStartDate(defaultStartDate);
        setEndDate(defaultStartDate);
        
        setMeetingStartTime('');
        setMeetingEndTime('');
        
        setReport('');
        setColor(meetingColors[0]);
      }
    }
  }, [isOpen, meetingToEdit, activeCustomer]);

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStartDate = e.target.value;
    setStartDate(newStartDate);
    if (!endDate || new Date(endDate) < new Date(newStartDate)) {
        setEndDate(newStartDate);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentCustomerId = meetingToEdit?.customerId || customer?.id;

    if (!currentCustomerId || !title || !startDate || !meetingStartTime || !endDate || !meetingEndTime) {
      alert("Please fill all required fields.");
      return;
    }

    const combinedStartTime = new Date(`${startDate}T${meetingStartTime}`);
    const combinedEndTime = new Date(`${endDate}T${meetingEndTime}`);

    if (combinedStartTime >= combinedEndTime) {
      alert("End time must be after start time.");
      return;
    }

    const meetingData = {
      customerId: currentCustomerId,
      title,
      notes,
      startTime: combinedStartTime.toISOString(),
      endTime: combinedEndTime.toISOString(),
      report,
      color,
    };
    
    if (meetingToEdit) {
      onSaveMeeting({ ...meetingToEdit, ...meetingData });
    } else {
      onSaveMeeting(meetingData as Omit<Meeting, 'id' | 'createdBy'>);
    }
    onClose();
  };
  
  const modalTitle = meetingToEdit ? 'Edit Meeting' : `Schedule Meeting for ${customer?.company}`;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={modalTitle}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="meeting-title" className="block text-sm font-medium text-slate-300">Title</label>
          <input type="text" id="meeting-title" value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
        </div>
        
        {meetingToEdit && (
            <div className="text-sm text-slate-400 -mt-2">
                Created by: <span className="font-medium text-slate-300">{meetingToEdit.createdBy}</span>
            </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label htmlFor="start-date" className="block text-sm font-medium text-slate-300">Start Time</label>
                <div className="flex gap-2 mt-1">
                    <input 
                        type="date" 
                        id="start-date" 
                        value={startDate} 
                        onChange={handleStartDateChange} 
                        required 
                        className="block w-2/3 bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
                    />
                    <input 
                        type="time" 
                        id="start-time" 
                        value={meetingStartTime} 
                        onChange={(e) => setMeetingStartTime(e.target.value)} 
                        required 
                        step="900" 
                        className="block w-1/3 bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
                    />
                </div>
            </div>
            <div>
                <label htmlFor="end-date" className="block text-sm font-medium text-slate-300">End Time</label>
                <div className="flex gap-2 mt-1">
                    <input 
                        type="date" 
                        id="end-date" 
                        value={endDate} 
                        onChange={(e) => setEndDate(e.target.value)} 
                        min={startDate}
                        required 
                        className="block w-2/3 bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
                    />
                    <input 
                        type="time" 
                        id="end-time" 
                        value={meetingEndTime} 
                        onChange={(e) => setMeetingEndTime(e.target.value)} 
                        required 
                        step="900" 
                        className="block w-1/3 bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" 
                    />
                </div>
            </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300">Color</label>
          <div className="mt-2 flex items-center gap-2">
            {meetingColors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-full ${c} transition-transform hover:scale-110 flex items-center justify-center border-2 ${color === c ? 'border-white' : 'border-transparent'}`}
                aria-label={`Select color ${c}`}
              >
                {color === c && <CheckIcon className="w-5 h-5 text-white" />}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="meeting-notes" className="block text-sm font-medium text-slate-300">Notes / Agenda</label>
          <textarea id="meeting-notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
        </div>

        {meetingToEdit && (
            <div>
                <label htmlFor="meeting-report" className="block text-sm font-medium text-slate-300">Meeting Report</label>
                <textarea id="meeting-report" value={report} onChange={(e) => setReport(e.target.value)} rows={4} className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Log meeting outcome, notes, and next steps here..."></textarea>
            </div>
        )}

        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-800 transition-colors">Cancel</button>
          <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-800 transition-colors">
            {meetingToEdit ? 'Save Changes' : 'Schedule Meeting'}
          </button>
        </div>
      </form>
    </Modal>
  );
};