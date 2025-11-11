import React from 'react';
import { Meeting } from '../types';
import { CalendarIcon, TrashIcon, PencilIcon } from './icons';

interface MeetingListProps {
  meetings: Meeting[];
  onEditMeeting: (meeting: Meeting) => void;
  onDeleteMeeting: (meetingId: string) => void;
}

export const MeetingList: React.FC<MeetingListProps> = ({ meetings, onEditMeeting, onDeleteMeeting }) => {
  const sortedMeetings = [...meetings].sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  };

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold text-slate-200 mb-4 flex items-center gap-2">
        <CalendarIcon className="w-6 h-6" />
        Scheduled Meetings
      </h3>
      {sortedMeetings.length > 0 ? (
        <ul className="space-y-3">
          {sortedMeetings.map((meeting) => (
            <li key={meeting.id} className="bg-slate-800 p-4 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors group">
              <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-3">
                        <span className={`flex-shrink-0 w-3 h-3 rounded-full ${meeting.color || 'bg-indigo-500'}`}></span>
                        <p className="font-bold text-indigo-400">{meeting.title}</p>
                    </div>
                    <div className="text-sm text-slate-400 flex items-center gap-x-3 mt-1 pl-6">
                        <span>
                            {formatDate(meeting.startTime)} - {new Date(meeting.endTime).toLocaleTimeString([], {timeStyle: 'short'})}
                        </span>
                        {meeting.createdBy && <span className="text-xs text-slate-500 border-l border-slate-600 pl-3">Created by: {meeting.createdBy}</span>}
                    </div>

                    {meeting.notes && <p className="mt-2 text-slate-300 whitespace-pre-wrap text-sm pl-6">{meeting.notes}</p>}
                    {meeting.report && (
                        <div className="mt-3 pt-3 border-t border-slate-700 pl-6">
                           <p className="text-sm font-semibold text-slate-400">Meeting Report</p> 
                           <p className="mt-1 text-slate-300 whitespace-pre-wrap text-sm">{meeting.report}</p>
                        </div>
                    )}
                  </div>
                   <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                            onClick={() => onEditMeeting(meeting)}
                            className="p-1 text-slate-500 hover:text-indigo-400 rounded-full hover:bg-slate-700 transition-colors"
                            title="Edit meeting"
                        >
                            <PencilIcon className="w-5 h-5" />
                       </button>
                       <button 
                            onClick={() => onDeleteMeeting(meeting.id)}
                            className="p-1 text-slate-500 hover:text-red-500 rounded-full hover:bg-slate-700 transition-colors"
                            title="Delete meeting"
                        >
                            <TrashIcon className="w-5 h-5" />
                       </button>
                   </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-500 text-center py-4">No meetings scheduled for this customer.</p>
      )}
    </div>
  );
};
