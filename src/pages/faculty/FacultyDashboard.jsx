import { useEffect, useState } from 'react';
import api from '../../services/api';
import StatCard from '../../components/shared/StatCard';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Badge } from '../../components/ui/badge';

const FacultyDashboard = () => {
  const [data, setData] = useState({
    stats: { total_classes: 0, active_classes: 0, cancelled_classes: 0 },
    today_classes: []
  });

  useEffect(() => {
    api.get('/faculty/dashboard').then(res => setData(res.data));
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Faculty Dashboard</h1>
        <p className="text-slate-500">Overview of your teaching schedule and classes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Classes" value={data.stats.total_classes} icon={Calendar} color="bg-indigo-600" />
        <StatCard title="Active Today" value={data.stats.active_classes} icon={CheckCircle} color="bg-emerald-600" />
        <StatCard title="Cancelled" value={data.stats.cancelled_classes} icon={XCircle} color="bg-red-600" />
      </div>

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Clock className="mr-2 text-blue-600" size={20} /> Today's Schedule
        </h3>
        {data.today_classes.length > 0 ? (
          <div className="space-y-4">
            {data.today_classes.map((cls) => (
              <div key={cls.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                <div>
                  <p className="font-bold text-slate-900">{cls.course}</p>
                  <p className="text-sm text-slate-500">{cls.course_code} • {cls.room} • {cls.time}</p>
                </div>
                <Badge variant={cls.status === 'active' ? 'success' : 'destructive'}>
                  {cls.status.toUpperCase()}
                </Badge>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-center py-8">No classes scheduled for today.</p>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;