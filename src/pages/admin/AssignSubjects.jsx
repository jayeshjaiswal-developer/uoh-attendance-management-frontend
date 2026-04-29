import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { useToast } from "../../components/ui/use-toast";

const AssignSubjects = () => {
  const { toast } = useToast();
  const [subjects, setSubjects] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [formData, setFormData] = useState({
    subject_id: '', faculty_id: '', day: 'Monday', 
    start_time: '', end_time: '', room: ''
  });

  const startSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];
  const endSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"];

  useEffect(() => {
    api.get('/admin/subjects').then(res => setSubjects(res.data));
    api.get('/admin/faculty').then(res => setFaculty(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.subject_id || !formData.faculty_id || !formData.day || !formData.start_time || !formData.end_time || !formData.room) {
      toast({ variant: "destructive", title: "Empty Fields", description: "All fields are mandatory." });
      return;
    }

    const startIdx = startSlots.indexOf(formData.start_time);
    const endIdx = endSlots.indexOf(formData.end_time);

    if (startIdx <= 3 && endIdx >= 4) {
      toast({ variant: "destructive", title: "Lunch Conflict", description: "Classes cannot span across the 01:00 PM - 02:00 PM Lunch break." });
      return;
    }

    if (endIdx < startIdx) {
      toast({ variant: "destructive", title: "Invalid Time", description: "End time must be after start time." });
      return;
    }

    try {
      await api.post('/admin/timetable', formData);
      toast({ title: "Success", description: "Timetable updated." });
      setFormData({ subject_id: '', faculty_id: '', day: 'Monday', start_time: '', end_time: '', room: '' });
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Failed to assign subject. Check availability." });
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader><CardTitle>Assign Subject to Timetable</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Select 
                value={subjects.find(s => s.id == formData.subject_id)?.course_name || ""} 
                onValueChange={v => {
                   const sub = subjects.find(s => s.course_name === v);
                   setFormData({...formData, subject_id: sub.id});
                }}
              >
                <SelectTrigger><SelectValue placeholder="Choose Subject" /></SelectTrigger>
                <SelectContent>
                  {subjects.map(s => <SelectItem key={s.id} value={s.course_name}>{s.course_code} - {s.course_name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Faculty</label>
              <Select 
                value={faculty.find(f => f.id == formData.faculty_id)?.full_name || ""} 
                onValueChange={v => {
                    const fac = faculty.find(f => f.full_name === v);
                    setFormData({...formData, faculty_id: fac.id});
                }}
              >
                <SelectTrigger><SelectValue placeholder="Choose Faculty" /></SelectTrigger>
                <SelectContent>
                  {faculty.map(f => <SelectItem key={f.id} value={f.full_name}>{f.full_name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Day</label>
                <Select value={formData.day} onValueChange={v => setFormData({...formData, day: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Room No.</label>
                <Input value={formData.room} placeholder="Room No." onChange={e => setFormData({...formData, room: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Start Time</label>
                <Select value={formData.start_time} onValueChange={v => setFormData({...formData, start_time: v})}>
                  <SelectTrigger><SelectValue placeholder="Start" /></SelectTrigger>
                  <SelectContent>
                    {startSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">End Time</label>
                <Select value={formData.end_time} onValueChange={v => setFormData({...formData, end_time: v})}>
                  <SelectTrigger><SelectValue placeholder="End" /></SelectTrigger>
                  <SelectContent>
                    {endSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" className="w-full bg-slate-900 h-11">Add to Timetable</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AssignSubjects;