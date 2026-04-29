import { useState } from 'react';
import api from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "../../components/ui/use-toast";

const UploadAttendance = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState(null);
  const { toast } = useToast();

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/faculty/attendance/upload', formData);
      setResults({ success: true, msg: res.data.msg, errors: res.data.errors });
      toast({ title: "Upload Complete" });
    } catch (err) {
      setResults({ success: false, msg: err.response?.data?.msg, errors: err.response?.data?.errors || [] });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="border-2 border-dashed border-slate-200 bg-slate-50/50 text-center">
        <CardHeader>
          <div className="mx-auto w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <Upload size={24} />
          </div>
          <CardTitle>Upload Attendance</CardTitle>
          <CardDescription className="pt-2">
            File must be <span className="font-bold">.xlsx</span> with columns:<br/>
            <code className="bg-slate-200 px-2 py-1 rounded text-xs mt-2 inline-block">
              roll_number, course_code, month, attended_classes, total_classes
            </code>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center pb-8">
          <input type="file" id="xl" className="hidden" accept=".xlsx" onChange={(e) => setFile(e.target.files[0])} />
          <label htmlFor="xl" className="cursor-pointer bg-white border px-6 py-3 rounded-lg shadow-sm hover:bg-slate-50 flex items-center mb-4">
            <FileSpreadsheet className="mr-2 text-emerald-600" size={20} />
            {file ? file.name : "Select Attendance File"}
          </label>
          <Button disabled={!file || uploading} onClick={handleUpload} className="w-full max-w-xs bg-blue-600">
            {uploading ? "Processing..." : "Upload Attendance"}
          </Button>
        </CardContent>
      </Card>

      {results && (
        <Card className={results.success ? "bg-emerald-50/50 border-emerald-200" : "bg-red-50/50 border-red-200"}>
          <CardContent className="pt-6">
            <div className="flex gap-3">
              {results.success ? <CheckCircle2 className="text-emerald-600" /> : <AlertCircle className="text-red-600" />}
              <div>
                <p className="font-bold text-slate-900">{results.msg}</p>
                {results.errors.length > 0 && (
                  <ul className="text-xs text-slate-600 mt-2 list-disc pl-4">
                    {results.errors.map((err, i) => <li key={i}>{err}</li>)}
                  </ul>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default UploadAttendance;