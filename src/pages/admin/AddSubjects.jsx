import { useState } from 'react';
import api from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { useToast } from "../../components/ui/use-toast";

const AddSubjects = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    course_code: '',
    course_name: '',
    subject_type: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.course_code || !formData.course_name || !formData.subject_type) {
      toast({ 
        variant: "destructive", 
        title: "Error", 
        description: "Please fill in Course Code, Name, and Type." 
      });
      return;
    }

    try {
      await api.post('/admin/subjects', formData);
      toast({ title: "Success", description: "Subject added to the global catalog." });
      setFormData({ course_code: '', course_name: '', subject_type: '' });
    } catch (err) {
      toast({ 
        variant: "destructive", 
        title: "Error", 
        description: "Subject with this code already exists." 
      });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create New Subject</CardTitle>
          <p className="text-sm text-slate-500">Add a subject to the universal catalog to assign it to any student or faculty.</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Course Code</label>
              <Input 
                placeholder="e.g. CS101 or ETH202" 
                value={formData.course_code} 
                onChange={e => setFormData({...formData, course_code: e.target.value})} 
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Course Name</label>
              <Input 
                placeholder="e.g. Data Structures" 
                value={formData.course_name} 
                onChange={e => setFormData({...formData, course_name: e.target.value})} 
              />
            </div>
              
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject Type</label>
              <Select value={formData.subject_type} onValueChange={v => setFormData({...formData, subject_type: v})}>
                <SelectTrigger><SelectValue placeholder="Select Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Theory">Theory</SelectItem>
                  <SelectItem value="Lab">Lab</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 h-11">
              Add Subject
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddSubjects;