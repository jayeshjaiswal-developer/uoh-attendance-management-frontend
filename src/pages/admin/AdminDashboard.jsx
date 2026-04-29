import { useEffect, useState } from 'react';
import api from '../../services/api';
import StatCard from '../../components/shared/StatCard';
import { Users, UserCheck, BookOpen, CalendarDays } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    total_faculty: 0,
    total_subjects: 0,
    total_classes: 0
  });

  useEffect(() => {
    api.get('/admin/dashboard/stats')
      .then(res => setStats(res.data))
      .catch(err => console.error("Error fetching stats", err));
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Overview</h1>
        <p className="text-slate-500">Welcome back! Here is what's happening in the system.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value={stats.total_students} 
          icon={Users} 
          color="bg-blue-600" 
        />
        <StatCard 
          title="Total Faculty" 
          value={stats.total_faculty} 
          icon={UserCheck} 
          color="bg-purple-600" 
        />
        <StatCard 
          title="Subjects" 
          value={stats.total_subjects} 
          icon={BookOpen} 
          color="bg-emerald-600" 
        />
        <StatCard 
          title="Active Classes" 
          value={stats.total_classes} 
          icon={CalendarDays} 
          color="bg-orange-600" 
        />
      </div>
    </div>
  );
};

export default AdminDashboard;