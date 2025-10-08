// components/admin/AdminUsers.jsx
import React, { useState, useEffect } from 'react';
import { Search, Mail, Calendar, Shield, MoreVertical, Edit, Trash2, Ban, UserCheck } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    // Mock data - replace with API call
    setUsers([
      {
        id: 1,
        username: 'john_adventurer',
        email: 'john@example.com',
        role: 'user',
        status: 'active',
        joinDate: '2024-01-01',
        videos: 12,
        lastActive: '2 hours ago'
      },
      {
        id: 2,
        username: 'sarah_travels',
        email: 'sarah@example.com',
        role: 'creator',
        status: 'active',
        joinDate: '2024-01-05',
        videos: 45,
        lastActive: '5 minutes ago'
      },
      {
        id: 3,
        username: 'admin_user',
        email: 'admin@example.com',
        role: 'admin',
        status: 'active',
        joinDate: '2023-12-15',
        videos: 0,
        lastActive: 'Currently active'
      }
    ]);
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage platform users and permissions</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Roles</option>
          <option value="user">User</option>
          <option value="creator">Creator</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center text-white font-bold">
                  {user.username[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold">{user.username}</h3>
                  <p className="text-sm text-muted-foreground flex items-center">
                    <Mail size={12} className="mr-1" />
                    {user.email}
                  </p>
                </div>
              </div>
              <div className="relative">
                <button className="p-1 hover:bg-muted rounded transition-colors">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Role</span>
                <span className={`font-medium ${
                  user.role === 'admin' ? 'text-red-600' :
                  user.role === 'creator' ? 'text-blue-600' : 'text-green-600'
                }`}>
                  {user.role}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className={`font-medium ${
                  user.status === 'active' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {user.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Videos</span>
                <span className="font-medium">{user.videos}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Joined</span>
                <span className="font-medium flex items-center">
                  <Calendar size={12} className="mr-1" />
                  {user.joinDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Active</span>
                <span className="font-medium">{user.lastActive}</span>
              </div>
            </div>

            <div className="flex space-x-2 mt-4 pt-4 border-t border-border">
              <button className="flex-1 py-2 px-3 bg-muted hover:bg-muted/80 rounded text-sm font-medium transition-colors flex items-center justify-center">
                <Edit size={14} className="mr-1" />
                Edit
              </button>
              <button className="flex-1 py-2 px-3 bg-muted hover:bg-muted/80 rounded text-sm font-medium transition-colors flex items-center justify-center">
                <Ban size={14} className="mr-1" />
                Ban
              </button>
              <button className="flex-1 py-2 px-3 bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded text-sm font-medium transition-colors flex items-center justify-center">
                <Trash2 size={14} className="mr-1" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;