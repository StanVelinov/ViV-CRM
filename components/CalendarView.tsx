import React, { useState } from 'react';
import { Meeting, Customer } from '../types';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface CalendarViewProps {
  meetings: Meeting[];
  customers: Customer[];
  onSelectMeeting: (meeting: Meeting) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ meetings, customers, onSelectMeeting }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const customersById = Object.fromEntries(customers.map(c => [c.id, c]));

  const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  
  const startDate = new Date(startOfMonth);
  const dayOfWeek = startDate.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const offset = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Calculate offset to make Monday the first day
  startDate.setDate(startDate.getDate() - offset);


  const endDate = new Date(endOfMonth);
  const endDayOfWeek = endDate.getDay();
  const endOffset = endDayOfWeek === 0 ? 0 : 7 - endDayOfWeek; // Calculate offset to make Sunday the last day
  endDate.setDate(endDate.getDate() + endOffset);


  const days = [];
  let day = new Date(startDate);

  while (day <= endDate) {
    days.push(new Date(day));
    day.setDate(day.getDate() + 1);
  }
  
  const meetingsByDate = meetings.reduce((acc, meeting) => {
    const date = new Date(meeting.startTime).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(meeting);
    return acc;
  }, {} as Record<string, Meeting[]>);

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const isToday = (date: Date) => new Date().toDateString() === date.toDateString();

  return (
    <div className="p-8 flex flex-col h-full">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">
          {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
        </h1>
        <div className="flex items-center gap-2">
            <button onClick={() => setCurrentDate(new Date())} className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600 transition-colors">Today</button>
            <button onClick={prevMonth} className="p-2 text-slate-400 hover:text-white bg-slate-700 hover:bg-slate-600 rounded-md transition-colors"><ChevronLeftIcon className="w-5 h-5"/></button>
            <button onClick={nextMonth} className="p-2 text-slate-400 hover:text-white bg-slate-700 hover:bg-slate-600 rounded-md transition-colors"><ChevronRightIcon className="w-5 h-5"/></button>
        </div>
      </header>
      <div className="grid grid-cols-7 text-center text-sm text-slate-400 font-semibold border-b border-t border-slate-700">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(dayName => (
            <div key={dayName} className="py-3">{dayName}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 grid-rows-6 flex-grow border-l border-slate-700">
        {days.map(d => {
          const meetingsForDay = meetingsByDate[d.toDateString()] || [];
          const isCurrentMonth = d.getMonth() === currentDate.getMonth();
          return (
            <div key={d.toString()} className={`relative p-2 border-r border-b border-slate-700 ${isCurrentMonth ? 'bg-slate-800/50' : 'bg-slate-800/20'}`}>
                <span className={`absolute top-2 left-2 text-sm font-semibold ${isCurrentMonth ? 'text-slate-300' : 'text-slate-600'} ${isToday(d) ? 'bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center' : ''}`}>{d.getDate()}</span>
                <div className="mt-8 space-y-1 overflow-y-auto h-full">
                    {meetingsForDay.map(meeting => {
                        const bgColor = meeting.color || 'bg-indigo-500';
                        return (
                             <div 
                                key={meeting.id} 
                                onClick={() => onSelectMeeting(meeting)}
                                className={`${bgColor} p-1.5 rounded-md text-left text-xs cursor-pointer hover:brightness-125 transition-all text-white`}
                            >
                                <p className="font-bold truncate">{meeting.title}</p>
                                <p className="opacity-80 truncate">{customersById[meeting.customerId]?.company}</p>
                                <p className="opacity-60 truncate">{meeting.createdBy}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};