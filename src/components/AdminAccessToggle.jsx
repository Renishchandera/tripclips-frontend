// components/AdminAccessToggle.jsx
import { useState } from 'react';
import { Shield, ShieldOff } from 'lucide-react';

export const AdminAccessToggle = () => {
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');

  const toggleAdminAccess = () => {
    const newAdminStatus = !isAdmin;
    setIsAdmin(newAdminStatus);
    localStorage.setItem('isAdmin', newAdminStatus.toString());
    localStorage.setItem('userRole', newAdminStatus ? 'admin' : 'user');
    
    // Reload to see changes
    window.location.reload();
  };

  return (
    <button
      onClick={toggleAdminAccess}
      className={`flex items-center gap-2 text-sm font-medium px-2 py-2 rounded-md transition-colors mb-1 ${
        isAdmin 
          ? 'bg-purple-600 text-white hover:bg-purple-700' 
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      }`}
    >
      {isAdmin ? <Shield size={18} /> : <ShieldOff size={18} />}
      {isAdmin ? 'Admin Mode' : 'User Mode'}
    </button>
  );
};