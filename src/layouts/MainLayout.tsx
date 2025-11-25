import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Map, 
  Truck, 
  FileText, 
  LogOut, 
  User,
  Activity,
  Shield
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getNavigationForRole, ROLE_DESCRIPTIONS } from '@/lib/permissions';

const iconMap = {
  Dashboard: LayoutDashboard,
  'Live Map': Map,
  Fleet: Truck,
  Incidents: FileText,
};

export const MainLayout = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  // Get navigation items based on user role
  const navigation = getNavigationForRole(user?.role);
  const roleDescription = user?.role ? ROLE_DESCRIPTIONS[user.role] : '';

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col shrink-0">
        {/* Logo */}
        <div className="p-6">
          <div className="flex items-center gap-2">
            <Activity className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold">ResQ</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            const Icon = iconMap[item.name as keyof typeof iconMap] || FileText;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-gray-800">
          <div className="mb-3 px-4 py-3 bg-gray-800 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-semibold text-blue-400 uppercase">
                {user?.role.replace('_', ' ')}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              {roleDescription}
            </p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <User className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {user?.email}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
