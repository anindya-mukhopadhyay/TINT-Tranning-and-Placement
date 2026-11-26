import React, { createContext, useContext, useState, useEffect } from 'react';
import * as storage from '../services/storageService';

const AppDataContext = createContext();

export const AppDataProvider = ({ children }) => {
  const [data, setData] = useState(storage.getDatabase());

  useEffect(() => {
    storage.initStorage();
    setData(storage.getDatabase());

    const handleUpdate = (e) => {
      setData(e.detail);
    };

    window.addEventListener('campusos_data_updated', handleUpdate);
    return () => window.removeEventListener('campusos_data_updated', handleUpdate);
  }, []);

  const refreshData = () => {
    setData(storage.getDatabase());
  };

  return (
    <AppDataContext.Provider value={{
      college: data.college,
      students: data.students || [],
      companies: data.companies || [],
      opportunities: data.opportunities || [],
      corridorSubmissions: data.corridorSubmissions || [],
      applications: data.applications || [],
      mailbox: data.mailbox || [],
      notifications: data.notifications || [],
      trainingPrograms: data.trainingPrograms || [],
      studentAttendance: data.studentAttendance || {},
      calendarEvents: data.calendarEvents || [],
      resumes: data.resumes || [],
      documents: data.documents || [],
      refreshData,
      storage
    }}>
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
