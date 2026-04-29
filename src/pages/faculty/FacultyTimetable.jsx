import { useEffect, useState } from 'react';
import api from '../../services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import { useToast } from "../../components/ui/use-toast";
import { Power, PowerOff } from "lucide-react";

const FacultyTimetable = () => {
  const [timetable, setTimetable] = useState([]);
  const { toast } = useToast();

  const fetchTimetable = () => {
    api.get('/faculty/timetable').then(res => setTimetable(res.data));
  };

  useEffect(() => { fetchTimetable(); }, []);

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'cancelled' : 'active';
    try {
      await api.patch(`/faculty/timetable/${id}/status`, { status: newStatus });
      toast({ title: "Status Updated", description: `Class marked as ${newStatus}` });
      fetchTimetable();
    } catch (err) {
      toast({ variant: "destructive", title: "Update Failed" });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Weekly Timetable</h1>
      <div className="bg-white rounded-xl border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Day</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Time / Room</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {timetable.map((item) => (
              <TableRow key={item.id} className={item.status === 'cancelled' ? 'bg-red-50/50' : ''}>
                <TableCell className="font-bold text-slate-700">{item.day}</TableCell>
                <TableCell>
                  <p className="font-medium">{item.course_name}</p>
                  <p className="text-xs text-slate-500">{item.course_code}</p>
                </TableCell>
                <TableCell>{item.start_time}-{item.end_time}<br/><span className="text-xs text-slate-400">{item.room}</span></TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${item.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {item.status.toUpperCase()}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => toggleStatus(item.id, item.status)}
                    className={item.status === 'active' ? "text-red-600 border-red-200 hover:bg-red-50" : "text-emerald-600 border-emerald-200 hover:bg-emerald-50"}
                  >
                    {item.status === 'active' ? <PowerOff size={14} className="mr-1"/> : <Power size={14} className="mr-1"/>}
                    {item.status === 'active' ? "Cancel Class" : "Activate"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default FacultyTimetable;