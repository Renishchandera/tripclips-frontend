// components/admin/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  Video, 
  Flag, 
  TrendingUp, 
  Eye,
  Clock,
  ThumbsUp,
  MessageCircle,
  Download,
  Calendar,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVideos: 0,
    pendingModeration: 0,
    totalViews: 0,
    engagementRate: 0,
    storageUsed: 0
  });

  const [recentActivity, setRecentActivity] = useState([]);
  const [topContent, setTopContent] = useState([]);
  const [timeRange, setTimeRange] = useState('7d');

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate API calls
    setStats({
      totalUsers: 12457,
      totalVideos: 3421,
      pendingModeration: 23,
      totalViews: 1245789,
      engagementRate: 68.5,
      storageUsed: 245.7
    });

    setRecentActivity([
      { id: 1, type: 'video_upload', user: 'john_doe', title: 'Mountain Hiking Adventure', time: '2 minutes ago' },
      { id: 2, type: 'user_signup', user: 'sarah_m', time: '5 minutes ago' },
      { id: 3, type: 'comment_reported', user: 'mike_t', title: 'Beach Vacation Guide', time: '10 minutes ago' },
      { id: 4, type: 'video_approved', user: 'admin', title: 'City Tour Vlog', time: '15 minutes ago' }
    ]);

    setTopContent([
      { id: 1, title: 'Alpine Trekking Guide', views: 15420, likes: 1245, growth: 12.5 },
      { id: 2, title: 'Desert Camping Tips', views: 12890, likes: 987, growth: 8.3 },
      { id: 3, title: 'Urban Exploration Secrets', views: 11230, likes: 856, growth: -2.1 }
    ]);
  }, [timeRange]);

  const StatCard = ({ title, value, icon: Icon, change, changeType }) => (
    <div className="bg-card rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold mt-2">{value}</p>
          {change && (
            <div className={`flex items-center mt-1 text-sm ${
              changeType === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}>
              {changeType === 'positive' ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
              <span className="ml-1">{change}%</span>
            </div>
          )}
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Monitor and manage your platform</p>
        </div>
        <div className="flex space-x-2">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-2 text-sm"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Total Users" 
          value={stats.totalUsers.toLocaleString()} 
          icon={Users}
          change={12.3}
          changeType="positive"
        />
        <StatCard 
          title="Total Videos" 
          value={stats.totalVideos.toLocaleString()} 
          icon={Video}
          change={8.7}
          changeType="positive"
        />
        <StatCard 
          title="Pending Moderation" 
          value={stats.pendingModeration} 
          icon={Flag}
          change={-5.2}
          changeType="negative"
        />
        <StatCard 
          title="Total Views" 
          value={stats.totalViews.toLocaleString()} 
          icon={Eye}
          change={15.8}
          changeType="positive"
        />
        <StatCard 
          title="Engagement Rate" 
          value={`${stats.engagementRate}%`} 
          icon={TrendingUp}
          change={3.2}
          changeType="positive"
        />
        <StatCard 
          title="Storage Used" 
          value={`${stats.storageUsed} GB`} 
          icon={Download}
          change={12.1}
          changeType="positive"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <Clock className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            {recentActivity.map(activity => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className={`p-2 rounded-full ${
                  activity.type === 'video_upload' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'user_signup' ? 'bg-green-100 text-green-600' :
                  activity.type === 'comment_reported' ? 'bg-red-100 text-red-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {activity.type === 'video_upload' && <Video size={16} />}
                  {activity.type === 'user_signup' && <Users size={16} />}
                  {activity.type === 'comment_reported' && <Flag size={16} />}
                  {activity.type === 'video_approved' && <ThumbsUp size={16} />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {activity.type === 'video_upload' && `${activity.user} uploaded "${activity.title}"`}
                    {activity.type === 'user_signup' && `New user ${activity.user} signed up`}
                    {activity.type === 'comment_reported' && `Comment reported on "${activity.title}"`}
                    {activity.type === 'video_approved' && `Video "${activity.title}" approved`}
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Content */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Top Performing Content</h2>
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            {topContent.map((content, index) => (
              <div key={content.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{content.title}</p>
                    <div className="flex space-x-3 text-xs text-muted-foreground">
                      <span>{content.views.toLocaleString()} views</span>
                      <span>{content.likes} likes</span>
                    </div>
                  </div>
                </div>
                <div className={`flex items-center text-sm ${
                  content.growth >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {content.growth >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                  <span className="ml-1">{Math.abs(content.growth)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-colors">
            <Users className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">Manage Users</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-colors">
            <Video className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">View Videos</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-colors">
            <Flag className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">Moderation</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-colors">
            <BarChart3 className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">Analytics</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;