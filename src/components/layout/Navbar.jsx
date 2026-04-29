import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="h-16 border-b bg-white/80 backdrop-blur-md sticky top-0 z-30 px-8 flex items-center justify-between">
      <div>
        <h2 className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          University Management System
        </h2>
      </div>

      <div className="flex items-center text-right">
        <div className="hidden sm:block">
          <p className="text-sm font-medium text-slate-900">{user?.full_name}</p>
          <p className="text-[10px] text-slate-400 uppercase tracking-tight">
            {user?.role} Account
          </p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;