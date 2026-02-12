import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut();
    navigate('/');
  };

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b flex items-center justify-between px-4 md:px-6">
      <button
        onClick={toggleSidebar}
        className="lg:hidden p-2 hover:bg-gray-100 rounded"
      >
        ☰
      </button>

      <h1 className="font-bold text-lg">Dashboard</h1>

      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        Logout
      </button>
    </header>
  );
};

export default Header;
