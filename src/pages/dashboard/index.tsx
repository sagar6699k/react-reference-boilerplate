import { useEffect } from "react";
import { getCurrentUser } from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";

const DashboardHome = () => {
  const { setUser } = useAuth();

  // useEffect(() => { 
  //   getCurrentUser().then(setUser);
  // }, []);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {["Revenue", "Users", "Growth"].map((item) => (
        <div
          key={item}
          className="p-6 rounded-xl bg-white dark:bg-gray-900 shadow"
        >
          <p className="text-sm text-gray-500">{item}</p>
          <h3 className="text-2xl font-bold mt-2">+24%</h3>
        </div>
      ))}
    </div>
  );
};

export default DashboardHome;
