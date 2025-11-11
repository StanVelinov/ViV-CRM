import React, { useState, useEffect, useMemo } from 'react';
import { CustomerList } from './components/CustomerList';
import { CustomerDetail } from './components/CustomerDetail';
import { AddCustomerModal } from './components/AddCustomerModal';
import { EditCustomerModal } from './components/EditCustomerModal';
import { MeetingModal } from './components/MeetingModal';
import { CalendarView } from './components/CalendarView';
import { Login } from './components/Login';
import { Customer, Meeting } from './types';
import { v4 as uuidv4 } from 'uuid';
import Papa from 'papaparse';

type View = 'customers' | 'calendar';

const App: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<View>('customers');
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  const [isAddCustomerModalOpen, setAddCustomerModalOpen] = useState(false);
  const [isEditCustomerModalOpen, setEditCustomerModalOpen] = useState(false);
  const [isMeetingModalOpen, setMeetingModalOpen] = useState(false);
  const [meetingToEdit, setMeetingToEdit] = useState<Meeting | null>(null);

  // Load data from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('crm_user');
      if(storedUser) setCurrentUser(storedUser);

      const storedCustomers = localStorage.getItem('customers');
      if (storedCustomers) setCustomers(JSON.parse(storedCustomers));

      const storedMeetings = localStorage.getItem('meetings');
      if (storedMeetings) setMeetings(JSON.parse(storedMeetings));
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
    }
  }, []);

  // Save data to localStorage
  useEffect(() => { localStorage.setItem('customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('meetings', JSON.stringify(meetings)); }, [meetings]);
  useEffect(() => { 
    if(currentUser) {
        localStorage.setItem('crm_user', currentUser);
    } else {
        localStorage.removeItem('crm_user');
    }
   }, [currentUser]);

  const selectedCustomer = useMemo(() => {
    return customers.find(c => c.id === selectedCustomerId) || null;
  }, [customers, selectedCustomerId]);
  
  // Auth handlers
  const handleLogin = (name: string) => {
    setCurrentUser(name);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Customer handlers
  const handleAddCustomer = (customerData: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer: Customer = { ...customerData, id: uuidv4(), createdAt: new Date().toISOString() };
    const updatedCustomers = [...customers, newCustomer].sort((a,b) => a.company.localeCompare(b.company));
    setCustomers(updatedCustomers);
    setSelectedCustomerId(newCustomer.id);
    setActiveView('customers');
  };

  const handleUpdateCustomer = (updatedCustomer: Customer) => {
    setCustomers(customers.map(c => c.id === updatedCustomer.id ? updatedCustomer : c).sort((a,b) => a.company.localeCompare(b.company)));
  };

  const handleDeleteCustomer = (id: string) => {
    if (window.confirm('Are you sure you want to delete this customer and all their meetings?')) {
      setCustomers(customers.filter(c => c.id !== id));
      setMeetings(meetings.filter(m => m.customerId !== id));
      if (selectedCustomerId === id) setSelectedCustomerId(null);
    }
  };
  
  const handleSelectCustomer = (id: string) => {
      setSelectedCustomerId(id);
      setActiveView('customers');
  };

  // Meeting handlers
  const handleOpenAddMeetingModal = () => {
      if (!selectedCustomer) return;
      setMeetingToEdit(null);
      setMeetingModalOpen(true);
  }

  const handleOpenEditMeetingModal = (meeting: Meeting) => {
      setMeetingToEdit(meeting);
      setMeetingModalOpen(true);
  }

  const handleSaveMeeting = (meetingData: Omit<Meeting, 'id' | 'createdBy'> | Meeting) => {
    if (!currentUser) {
      alert("No user logged in. Cannot save meeting.");
      return;
    }
    if ('id' in meetingData) { // Editing existing meeting
        setMeetings(meetings.map(m => m.id === meetingData.id ? meetingData : m));
    } else { // Adding new meeting
        const newMeeting: Meeting = { ...meetingData, id: uuidv4(), createdBy: currentUser };
        setMeetings([...meetings, newMeeting]);
    }
  };

  const handleDeleteMeeting = (meetingId: string) => {
    if (window.confirm('Are you sure you want to delete this meeting?')) {
      setMeetings(meetings.filter(m => m.id !== meetingId));
    }
  };

  // Import handler
  const handleImportCustomers = (file: File) => {
    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
            const newCustomers: Customer[] = (results.data as any[]).map((row: any) => ({
                id: uuidv4(),
                createdAt: new Date().toISOString(),
                company: row.company || '',
                name: row.name || row['Лице за контакт'] || '',
                email: row.email || '',
                phone: row.phone || '',
                city: row.city || row['Град'] || '',
                address: row.address || row['Адрес'] || '',
                comments: row.comments || row['Коментари'] || '',
                agreements: row.agreements || row['Допълнителни договорки'] || '',
            })).filter(c => c.company); 

            if(newCustomers.length > 0) {
              const updatedCustomers = [...customers, ...newCustomers].sort((a,b) => a.company.localeCompare(b.company));
              setCustomers(updatedCustomers);
              alert(`${newCustomers.length} customers imported successfully!`);
            } else {
              alert("No valid customer data found in the file. Ensure the CSV has a 'company' column.");
            }
        },
        error: (error: any) => { console.error("CSV Parsing Error:", error); alert("Error parsing CSV file."); }
    });
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-900 text-slate-300 font-sans">
      <CustomerList 
        customers={customers}
        selectedCustomerId={selectedCustomerId}
        currentUser={currentUser}
        onSelectCustomer={handleSelectCustomer}
        onAddCustomerClick={() => setAddCustomerModalOpen(true)}
        onImportCustomers={handleImportCustomers}
        onLogout={handleLogout}
      />

      <main className="flex-grow h-screen flex flex-col">
        <div className="flex-shrink-0 bg-slate-800/50 border-b border-slate-700 px-8">
            <nav className="flex space-x-4">
                <button onClick={() => setActiveView('customers')} className={`py-3 px-1 text-sm font-medium border-b-2 ${activeView === 'customers' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-400 hover:border-slate-500 hover:text-slate-200'}`}>Customer Details</button>
                <button onClick={() => setActiveView('calendar')} className={`py-3 px-1 text-sm font-medium border-b-2 ${activeView === 'calendar' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-400 hover:border-slate-500 hover:text-slate-200'}`}>Calendar</button>
            </nav>
        </div>
        <div className="flex-grow overflow-y-auto">
            {activeView === 'customers' ? (
                <div className="p-8">
                    <CustomerDetail
                        customer={selectedCustomer}
                        meetings={meetings}
                        onEditCustomer={() => setEditCustomerModalOpen(true)}
                        onDeleteCustomer={handleDeleteCustomer}
                        onAddMeeting={handleOpenAddMeetingModal}
                        onEditMeeting={handleOpenEditMeetingModal}
                        onDeleteMeeting={handleDeleteMeeting}
                    />
                </div>
            ) : (
                <CalendarView 
                    meetings={meetings}
                    customers={customers}
                    onSelectMeeting={handleOpenEditMeetingModal}
                />
            )}
        </div>
      </main>
      
      <AddCustomerModal 
        isOpen={isAddCustomerModalOpen}
        onClose={() => setAddCustomerModalOpen(false)}
        onAddCustomer={handleAddCustomer}
      />

      <EditCustomerModal
        isOpen={isEditCustomerModalOpen}
        onClose={() => setEditCustomerModalOpen(false)}
        onUpdateCustomer={handleUpdateCustomer}
        customer={selectedCustomer}
      />

      <MeetingModal
        isOpen={isMeetingModalOpen}
        onClose={() => setMeetingModalOpen(false)}
        onSaveMeeting={handleSaveMeeting}
        customer={selectedCustomer}
        meetingToEdit={meetingToEdit}
      />
    </div>
  );
};

export default App;
