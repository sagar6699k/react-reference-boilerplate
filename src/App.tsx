import './App.css';
import { AuthProvider } from './context/AuthContext';
import { AppRouterProvider } from './routes/router';

function App() {
  return (
    <>
      <AuthProvider>
        <AppRouterProvider />
      </AuthProvider>
      ;
    </>
  );
}

export default App;
