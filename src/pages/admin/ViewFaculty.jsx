import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import { Trash2, BookOpen } from "lucide-react";
import { Badge } from "../../components/ui/badge";

const ViewFaculty = () => {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    api.get('/admin/faculty').then(res => setFaculty(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Delete this faculty record?")) {
      await api.delete(`/admin/faculty/${id}`);
      setFaculty(faculty.filter(f => f.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Faculty Directory</h1>
      <div className="bg-white rounded-xl border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Faculty Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Assigned Subjects</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {faculty.map((f) => (
              <TableRow key={f.id}>
                <TableCell className="font-medium">{f.full_name}<br/><span className="text-xs text-slate-500">{f.email}</span></TableCell>
                <TableCell>{f.department}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {f.subjects.map((s, idx) => (
                      <Badge key={idx} variant="secondary" className="text-[10px]">{s}</Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(f.id)} className="text-red-500">
                    <Trash2 size={18} />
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

export default ViewFaculty;