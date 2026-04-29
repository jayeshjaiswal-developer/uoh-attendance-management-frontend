import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { useToast } from "../../components/ui/use-toast";

const AddStudent = () => {
  const { toast } = useToast();
  const [allSubjects, setAllSubjects] = useState([]);
  const [formData, setFormData] = useState({
    full_name: '', roll_number: '', email: '', password: '',
    degree: '', department: '', year: '', semester: '',
    subject_ids: []
  });

  useEffect(() => {
    api.get('/admin/subjects').then(res => setAllSubjects(res.data));
  }, []);

  const handleSubjectToggle = (id) => {
    const updated = formData.subject_ids.includes(id)
      ? formData.subject_ids.filter(sid => sid !== id)
      : [...formData.subject_ids, id];
    setFormData({ ...formData, subject_ids: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const { subject_ids, ...textFields } = formData;
    if (Object.values(textFields).some(v => v === '')) {
      toast({ variant: "destructive", title: "Error", description: "Please fill all profile fields." });
      return;
    }

    if (formData.subject_ids.length < 4 || formData.subject_ids.length > 7) {
      toast({ variant: "destructive", title: "Subject Error", description: "Assign between 4 and 7 subjects." });
      return;
    }

    try {
      await api.post('/admin/students', formData);
      toast({ title: "Success", description: "Student created successfully." });
      setFormData({ full_name: '', roll_number: '', email: '', password: '', degree: '', department: '', year: '', semester: '', subject_ids: [] });
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: err.response?.data?.msg || "Failed to add student" });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader><CardTitle>Register New Student</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Full Name" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} />
              <Input placeholder="Roll Number" value={formData.roll_number} onChange={e => setFormData({...formData, roll_number: e.target.value})} />
              <Input placeholder="Email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              <Input placeholder="Password" type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
              
              <Select value={formData.degree} onValueChange={v => setFormData({...formData, degree: v})}>
                <SelectTrigger><SelectValue placeholder="Select Degree" /></SelectTrigger>
                <SelectContent>
                  {["B.Tech", "M.Tech", "B.A", "M.A", "B.Sc", "M.Sc"].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>

              <Select value={formData.department} onValueChange={v => setFormData({...formData, department: v})}>
                <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                <SelectContent>
                  {["CSE", "ECE", "MECH", "Mathematics", "Arts", "Ethics"].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>

              <Input placeholder="Year" type="number" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} />
              <Input placeholder="Semester" type="number" value={formData.semester} onChange={e => setFormData({...formData, semester: e.target.value})} />
            </div>

            <div className="space-y-3">
              <label className="font-bold text-slate-700 block">Assign Subjects (Must select 4 to 7)</label>
              <div className="grid grid-cols-2 gap-2 border rounded-lg p-4 bg-slate-50 max-h-60 overflow-y-auto">
                {allSubjects.map(sub => (
                  <label key={sub.id} className="flex items-center space-x-3 p-2 hover:bg-white rounded cursor-pointer">
                    <input type="checkbox" checked={formData.subject_ids.includes(sub.id)} onChange={() => handleSubjectToggle(sub.id)} />
                    <span className="text-sm">{sub.course_code} - {sub.course_name}</span>
                  </label>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full bg-blue-600 h-11">Register Student</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddStudent;