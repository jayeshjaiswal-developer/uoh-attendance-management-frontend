import { useEffect, useState } from 'react';
import api from '../../services/api';
import { Card, CardContent } from "../../components/ui/card";
import { GraduationCap, BookOpen, Clock, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils';

const StudentDashboard = () => {
  const [data, setData] = useState({ profile: {}, timetable: [], subjects: [] });
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];
  
  const timeLabels = [
    "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00", "12:00 - 01:00", 
    "01:00 - 02:00", "02:00 - 03:00", "03:00 - 04:00", "04:00 - 05:00", "05:00 - 06:00"
  ];

  useEffect(() => {
    api.get('/student/dashboard').then(res => {
      api.get('/student/timetable').then(ttRes => {
        setData({ ...res.data, timetable: ttRes.data });
      });
    });
  }, []);

  const isCellOccupied = (day, time) => {
    return data.timetable.some(entry => {
      if (entry.day !== day) return false;
      const startIdx = timeSlots.indexOf(entry.start_time);
      const currentIdx = timeSlots.indexOf(time);
      const endMap = {"10:00 AM": 1, "11:00 AM": 2, "12:00 PM": 3, "01:00 PM": 4, "03:00 PM": 6, "04:00 PM": 7, "05:00 PM": 8, "06:00 PM": 9};
      const entryEndIdx = endMap[entry.end_time];
      return currentIdx > startIdx && currentIdx < entryEndIdx;
    });
  };

  const getEntryAt = (day, time) => {
    return data.timetable.find(e => e.day === day && e.start_time === time);
  };

  const calculateColSpan = (entry) => {
    const endMap = {"10:00 AM": 1, "11:00 AM": 2, "12:00 PM": 3, "01:00 PM": 4, "03:00 PM": 6, "04:00 PM": 7, "05:00 PM": 8, "06:00 PM": 9};
    const startIdx = timeSlots.indexOf(entry.start_time);
    const endIdx = endMap[entry.end_time];
    return endIdx - startIdx;
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      <div className="bg-blue-600 rounded-xl p-8 text-white shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-semibold tracking-tight">{data.profile.full_name}</h1>
            <p className="text-blue-100 text-sm mt-1">{data.profile.degree} in {data.profile.department}</p>
          </div>
          <div className="bg-blue-500/50 px-6 py-2 rounded-full flex items-center gap-3">
            <span className="text-[10px] uppercase font-medium text-blue-100">Roll</span>
            <span className="text-base font-mono font-medium text-white">{data.profile.roll_number}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden sticky top-6">
            <div className="p-4 bg-slate-50 border-b border-slate-200">
              <h3 className="text-sm font-semibold text-slate-700 flex items-center">
                <BookOpen className="mr-2 text-blue-500" size={16} /> My Courses
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {data.subjects.map((sub, i) => (
                <div key={i} className="p-4 hover:bg-blue-50/30 transition-colors">
                  <p className="text-sm text-slate-800">{sub.course_name}</p>
                  <p className="text-[10px] font-mono text-slate-400 mt-1">{sub.course_code}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-9">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full border-collapse table-fixed min-w-[900px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-3 text-[10px] font-medium uppercase text-slate-500 border-r border-slate-200 w-28">Day / Time</th>
                  {timeLabels.map((label, idx) => (
                    <th key={idx} className="p-3 text-[10px] font-medium text-slate-500 border-r border-slate-200">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {days.map(day => (
                  <tr key={day} className={cn(
                    "border-b border-slate-200 h-20 transition-colors",
                    day === today ? "bg-slate-100" : "bg-white"
                  )}>
                    <td className="p-3 text-[11px] font-medium border-r border-slate-200 text-center uppercase tracking-wider text-slate-500">
                      {day}
                    </td>
                    
                    {timeSlots.map((time) => {
                      if (time === "01:00 PM") {
                        return (
                          <td key="lunch" className="bg-amber-200 border-r border-slate-200 text-center align-middle">
                            <span className="text-[10px] font-normal text-slate-600 uppercase tracking-widest">Lunch</span>
                          </td>
                        );
                      }

                      if (isCellOccupied(day, time)) return null;

                      const entry = getEntryAt(day, time);
                      const colSpan = entry ? calculateColSpan(entry) : 1;

                      return (
                        <td 
                          key={day + time} 
                          colSpan={colSpan} 
                          className={cn(
                            "p-2 border-r border-slate-200 align-middle text-center",
                            entry?.status === 'cancelled' ? "bg-red-50" : ""
                          )}
                        >
                          {entry && (
                            <div className="px-1 text-slate-700">
                              <p className="text-xs font-normal uppercase leading-snug">
                                {entry.course_name}
                              </p>
                              <div className="flex flex-col mt-1 text-[10px] text-slate-500 space-y-0.5">
                                <span className="font-normal">{entry.faculty}</span>
                                <span className="font-normal text-slate-400">
                                  {entry.room}
                                </span>
                              </div>
                              {entry.status === 'cancelled' && (
                                <p className="text-[9px] text-red-500 mt-1 uppercase">Cancelled</p>
                              )}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;