import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { useToast } from "../../components/ui/use-toast";

const AddFaculty = () => {
  const { toast } = useToast();
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    full_name: '', email: '', password: '', department: '', subject_ids: []
  });

  useEffect(() => {
    api.get('/admin/subjects').then(res => setSubjects(res.data));
  }, []);

  const handleSubjectCheck = (id) => {
    const updated = formData.subject_ids.includes(id)
      ? formData.subject_ids.filter(sid => sid !== id)
      : [...formData.subject_ids, id];
    setFormData({ ...formData, subject_ids: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.full_name || !formData.email || !formData.password || !formData.department) {
      toast({ variant: "destructive", title: "Error", description: "All profile fields are required." });
      return;
    }

    if (formData.subject_ids.length === 0) {
      toast({ variant: "destructive", title: "Error", description: "Assign at least one subject to this faculty." });
      return;
    }

    try {
      await api.post('/admin/faculty', formData);
      toast({ title: "Success", description: "Faculty registered." });
      setFormData({ full_name: '', email: '', password: '', department: '', subject_ids: [] });
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Failed to create account." });
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader><CardTitle>Add Faculty Member</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Full Name" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} />
              <Input placeholder="Email" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              <Select value={formData.department} onValueChange={v => setFormData({...formData, department: v})}>
                <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                <SelectContent>
                  {["CSE", "ECE", "MECH", "Mathematics", "Arts", "Ethics"].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input placeholder="Password" type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium block">Assign Subjects</label>
              <div className="grid grid-cols-2 gap-2 border rounded-md p-4 bg-slate-50 max-h-40 overflow-y-auto">
                {subjects.map(sub => (
                  <label key={sub.id} className="flex items-center space-x-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={formData.subject_ids.includes(sub.id)} onChange={() => handleSubjectCheck(sub.id)} />
                    <span>{sub.course_code} - {sub.course_name}</span>
                  </label>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full bg-blue-600 h-11">Register Faculty</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddFaculty;