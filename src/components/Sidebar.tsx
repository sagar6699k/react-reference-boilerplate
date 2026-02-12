import { NavLink } from 'react-router-dom';

const menu = [
  { label: 'Home', path: '/dashboard', icon: '🏠' },
  { label: 'Projects', path: '/dashboard/projects', icon: '📁' },
  { label: 'Analytics', path: '/dashboard/analytics', icon: '📊' },
  { label: 'Profile', path: '/dashboard/profile', icon: '👤' },
  { label: 'Settings', path: '/dashboard/settings', icon: '⚙️' },
];

const Sidebar = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) => {
  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 lg:hidden z-30"
        />
      )}

      <aside
        className={`fixed lg:relative z-40 h-screen w-64 bg-gray-900 text-white transform transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 font-bold text-xl border-b border-gray-800">
            SK App
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menu.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition
                  ${
                    isActive
                      ? 'bg-indigo-600'
                      : 'hover:bg-gray-800 text-gray-300'
                  }`
                }
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-800 text-xs text-gray-400">
            © 2026 SK App
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
