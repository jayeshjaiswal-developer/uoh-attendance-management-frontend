import { useEffect, useState } from 'react';
import api from '../../services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { BarChart3, Info } from 'lucide-react';
import { cn } from '../../lib/utils';

const StudentAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [months, setMonths] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');

  useEffect(() => {
    api.get('/student/attendance/months').then(res => {
      setMonths(res.data);
      if (res.data.length > 0) setSelectedMonth(res.data[0]);
      else setSelectedMonth(new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date()));
    });
  }, []);

  useEffect(() => {
    if (selectedMonth) {
      api.get(`/student/attendance?month=${selectedMonth}`).then(res => setAttendance(res.data));
    }
  }, [selectedMonth]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Attendance Tracker</h1>
        {/* Changed to w-40 for a consistent, professional width */}
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="w-40 bg-white">
            <SelectValue placeholder="Month" />
          </SelectTrigger>
          <SelectContent className="w-40">
            {months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader className="bg-slate-50/50 border-b">
          <CardTitle className="text-base flex items-center">
            <BarChart3 className="mr-2 text-blue-600" size={18} /> Records for {selectedMonth}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Subject</TableHead>
                <TableHead>Classes Attended</TableHead>
                <TableHead>Percentage</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.map((rec) => (
                <TableRow key={rec.id}>
                  <TableCell className="pl-6">
                    <p className="font-bold text-slate-800">{rec.course_name}</p>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">{rec.course_code}</p>
                  </TableCell>
                  <TableCell className="text-sm">
                    <span className="font-bold text-slate-900">{rec.attended}</span> / <span className="text-slate-500">{rec.total}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={cn("h-full", rec.percentage < 75 ? "bg-red-500" : "bg-emerald-500")}
                          style={{ width: `${rec.percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{rec.percentage}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                      rec.percentage < 75 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                    )}>
                      {rec.percentage < 75 ? "Shortage" : "Eligible"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {attendance.length === 0 && <p className="text-center py-10 text-slate-400 text-sm italic">No data found for this month.</p>}
        </CardContent>
      </Card>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex gap-3">
        <Info className="text-blue-600 shrink-0" size={18} />
        <p className="text-xs text-blue-800 leading-relaxed">
          Maintain at least <strong>75% attendance</strong> per subject to be eligible for finals.
        </p>
      </div>
    </div>
  );
};

export default StudentAttendance;