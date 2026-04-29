import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddStudent from './pages/admin/AddStudent';
import ViewStudents from './pages/admin/ViewStudents';
import AddFaculty from './pages/admin/AddFaculty';
import ViewFaculty from './pages/admin/ViewFaculty';
import AddSubjects from './pages/admin/AddSubjects';
import AssignSubjects from './pages/admin/AssignSubjects';
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import FacultyTimetable from './pages/faculty/FacultyTimetable';
import UploadAttendance from './pages/faculty/UploadAttendance';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentAttendance from './pages/student/StudentAttendance';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout />
        </ProtectedRoute>
      }>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="add-student" element={<AddStudent />} />
        <Route path="view-students" element={<ViewStudents />} />
        <Route path="add-faculty" element={<AddFaculty />} />
        <Route path="view-faculty" element={<ViewFaculty />} />
        <Route path="add-subjects" element={<AddSubjects />} />
        <Route path="assign-subjects" element={<AssignSubjects />} />
      </Route>

      <Route path="/faculty" element={
        <ProtectedRoute allowedRoles={['faculty']}>
          <Layout />
        </ProtectedRoute>
      }>
        <Route path="dashboard" element={<FacultyDashboard />} />
        <Route path="timetable" element={<FacultyTimetable />} />
        <Route path="upload-attendance" element={<UploadAttendance />} />
      </Route>

      <Route path="/student" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout />
        </ProtectedRoute>
      }>
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="attendance" element={<StudentAttendance />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;