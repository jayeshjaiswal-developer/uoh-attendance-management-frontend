import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  UserPlus, 
  Users, 
  BookOpen, 
  Calendar, 
  Upload, 
  BarChart, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = {
    admin: [
      { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { name: 'Add Student', path: '/admin/add-student', icon: UserPlus },
      { name: 'View Students', path: '/admin/view-students', icon: Users },
      { name: 'Add Faculty', path: '/admin/add-faculty', icon: UserPlus },
      { name: 'View Faculty', path: '/admin/view-faculty', icon: Users },
      { name: 'Add Subjects', path: '/admin/add-subjects', icon: BookOpen },
      { name: 'Assign Subjects', path: '/admin/assign-subjects', icon: GraduationCap },
    ],
    faculty: [
      { name: 'Dashboard', path: '/faculty/dashboard', icon: LayoutDashboard },
      { name: 'Timetable', path: '/faculty/timetable', icon: Calendar },
      { name: 'Upload Attendance', path: '/faculty/upload-attendance', icon: Upload },
    ],
    student: [
      { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
      { name: 'Attendance', path: '/student/attendance', icon: BarChart },
    ],
  };

  const items = menuItems[user?.role] || [];

  return (
    <div className={cn(
      "h-screen bg-slate-900 text-slate-100 transition-all duration-300 flex flex-col sticky top-0",
      collapsed ? "w-20" : "w-64"
    )}>
      <div className="p-6 flex items-center justify-between">
        {!collapsed && <span className="font-bold text-xl tracking-tight">UNI PORTAL</span>}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-white hover:bg-slate-800"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </Button>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center p-3 rounded-lg transition-colors",
              isActive 
                ? "bg-blue-600 text-white" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon size={22} className={cn(!collapsed && "mr-3")} />
            {!collapsed && <span>{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="flex items-center w-full p-3 text-slate-400 hover:bg-red-900/20 hover:text-red-400 rounded-lg transition-colors"
        >
          <LogOut size={22} className={cn(!collapsed && "mr-3")} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;