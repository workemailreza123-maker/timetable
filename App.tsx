
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import WeeklySchedule from './components/WeeklySchedule';
import { Tab, CurrentStatus } from './types';
import { TIMETABLE_DATA } from './constants';
import { getCurrentStatus } from './utils/timeUtils';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.OVERVIEW);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [status, setStatus] = useState<CurrentStatus>(getCurrentStatus(TIMETABLE_DATA));

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      setStatus(getCurrentStatus(TIMETABLE_DATA));
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  const formattedDate = currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).toUpperCase();

  const renderContent = () => {
    switch (activeTab) {
      case Tab.OVERVIEW:
        return <Dashboard status={status} />;
      case Tab.SCHEDULE:
        return <WeeklySchedule />;
      default:
        return <Dashboard status={status} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      time={formattedTime} 
      date={formattedDate}
    >
      <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
