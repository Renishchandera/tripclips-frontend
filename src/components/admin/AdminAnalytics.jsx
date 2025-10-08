// components/admin/AdminAnalytics.jsx
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, 
  Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ComposedChart, 
  Scatter, Legend 
} from 'recharts';
import { 
  TrendingUp, Users, Eye, Clock, ThumbsUp, MessageCircle, 
  MapPin, Heart, Share2, Download, Calendar, Filter,
  ArrowUp, ArrowDown, Play, Bookmark, Star, Zap,
  BarChart3, PieChart as PieChartIcon, LineChart as LineChartIcon,
  Activity, Globe, Smartphone, Monitor
} from 'lucide-react';

const AdminAnalytics = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState({});

  // Mock data - Replace with your API calls
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setAnalyticsData({
        // Overview Metrics
        overviewMetrics: {
          totalUsers: 12457,
          totalVideos: 3421,
          totalItineraries: 892,
          totalPlaces: 1567,
          totalViews: 1245789,
          totalLikes: 289456,
          totalComments: 89234,
          totalSaves: 156789,
          engagementRate: 68.5,
          avgWatchTime: 8.2,
          newUsersToday: 42,
          uploadsToday: 18
        },

        // Growth Trends
        growthData: [
          { date: 'Jan 1', users: 100, videos: 45, itineraries: 12, places: 23 },
          { date: 'Jan 2', users: 150, videos: 67, itineraries: 18, places: 34 },
          { date: 'Jan 3', users: 200, videos: 89, itineraries: 25, places: 45 },
          { date: 'Jan 4', users: 280, videos: 112, itineraries: 32, places: 56 },
          { date: 'Jan 5', users: 350, videos: 145, itineraries: 41, places: 67 },
          { date: 'Jan 6', users: 420, videos: 178, itineraries: 49, places: 78 },
          { date: 'Jan 7', users: 500, videos: 210, itineraries: 56, places: 89 },
        ],

        // Content Distribution
        contentDistribution: [
          { name: 'Travel Videos', value: 35, color: '#0088FE' },
          { name: 'Adventure Guides', value: 25, color: '#00C49F' },
          { name: 'Cultural Itineraries', value: 20, color: '#FFBB28' },
          { name: 'Place Reviews', value: 15, color: '#FF8042' },
          { name: 'Travel Tips', value: 5, color: '#8884D8' },
        ],

        // Engagement Metrics
        engagementData: [
          { platform: 'Web', sessions: 45000, duration: 12.5, bounceRate: 35 },
          { platform: 'Mobile', sessions: 68000, duration: 8.2, bounceRate: 42 },
          { platform: 'Tablet', sessions: 12000, duration: 10.1, bounceRate: 38 },
        ],

        // User Demographics
        userDemographics: [
          { age: '18-24', users: 25, engagement: 75 },
          { age: '25-34', users: 35, engagement: 82 },
          { age: '35-44', users: 20, engagement: 68 },
          { age: '45-54', users: 12, engagement: 55 },
          { age: '55+', users: 8, engagement: 45 },
        ],

        // Top Performing Content
        topVideos: [
          { id: 1, title: 'Alpine Trekking Guide', views: 15420, likes: 1245, saves: 567, growth: 12.5 },
          { id: 2, title: 'Desert Camping Tips', views: 12890, likes: 987, saves: 432, growth: 8.3 },
          { id: 3, title: 'Urban Exploration Secrets', views: 11230, likes: 856, saves: 389, growth: -2.1 },
        ],

        topItineraries: [
          { id: 1, title: '7-Day Japan Adventure', views: 8920, saves: 1234, vibeRating: 4.8 },
          { id: 2, title: 'European Backpacking Route', views: 7650, saves: 987, vibeRating: 4.6 },
          { id: 3, title: 'Southeast Asia Budget Trip', views: 6540, saves: 765, vibeRating: 4.7 },
        ],

        topPlaces: [
          { id: 1, name: 'Mount Fuji', visits: 4567, vibeRating: 4.9, saves: 1234 },
          { id: 2, name: 'Santorini Beaches', visits: 3890, vibeRating: 4.8, saves: 987 },
          { id: 3, name: 'Bali Temples', visits: 3456, vibeRating: 4.7, saves: 876 },
        ],

        // Real-time Activity
        realTimeActivity: [
          { type: 'video_upload', user: 'john_adventurer', content: 'Mountain Hiking', time: '2 min ago' },
          { type: 'itinerary_save', user: 'sarah_travels', content: 'Japan 7-Day Trip', time: '5 min ago' },
          { type: 'place_review', user: 'mike_explorer', content: 'Eiffel Tower', time: '8 min ago' },
          { type: 'comment_post', user: 'travel_lover', content: 'Great video!', time: '12 min ago' },
        ],

        // Geographic Distribution
        geographicData: [
          { country: 'USA', users: 4500, sessions: 12000 },
          { country: 'UK', users: 3200, sessions: 8900 },
          { country: 'Canada', users: 1800, sessions: 5600 },
          { country: 'Australia', users: 1500, sessions: 4200 },
          { country: 'Germany', users: 2200, sessions: 6100 },
        ],

        // Device Usage
        deviceUsage: [
          { device: 'Desktop', percentage: 45, sessions: 45000 },
          { device: 'Mobile', percentage: 50, sessions: 50000 },
          { device: 'Tablet', percentage: 5, sessions: 5000 },
        ],

        // Vibe Rating Distribution
        vibeRatingDistribution: [
          { rating: '1 Star', count: 45 },
          { rating: '2 Stars', count: 89 },
          { rating: '3 Stars', count: 234 },
          { rating: '4 Stars', count: 567 },
          { rating: '5 Stars', count: 892 },
        ],
      });
      setIsLoading(false);
    };

    fetchAnalyticsData();
  }, [timeRange]);

  // Metric Card Component
  const MetricCard = ({ title, value, change, changeType, icon: Icon, color = 'blue' }) => {
    const colorClasses = {
      blue: 'text-blue-600 bg-blue-100',
      green: 'text-green-600 bg-green-100',
      purple: 'text-purple-600 bg-purple-100',
      orange: 'text-orange-600 bg-orange-100',
      red: 'text-red-600 bg-red-100',
    };

    return (
      <div className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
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
                <span className="text-muted-foreground ml-1">vs last period</span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </div>
    );
  };

  // Loading Skeleton
  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <div className="flex justify-between items-center">
          <div>
            <div className="h-8 w-64 bg-muted rounded animate-pulse"></div>
            <div className="h-4 w-48 bg-muted rounded animate-pulse mt-2"></div>
          </div>
          <div className="h-10 w-32 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-xl animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Analytics Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">Real-time insights and performance metrics</p>
        </div>
        <div className="flex items-center space-x-4">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          <button className="flex items-center px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
            <Download size={16} className="mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-muted rounded-lg p-1">
        {['overview', 'content', 'users', 'engagement', 'geographic'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Total Users"
              value={analyticsData.overviewMetrics?.totalUsers?.toLocaleString()}
              change={12.3}
              changeType="positive"
              icon={Users}
              color="blue"
            />
            <MetricCard
              title="Total Videos"
              value={analyticsData.overviewMetrics?.totalVideos?.toLocaleString()}
              change={8.7}
              changeType="positive"
              icon={Play}
              color="green"
            />
            <MetricCard
              title="Total Itineraries"
              value={analyticsData.overviewMetrics?.totalItineraries?.toLocaleString()}
              change={15.2}
              changeType="positive"
              icon={MapPin}
              color="purple"
            />
            <MetricCard
              title="Total Places"
              value={analyticsData.overviewMetrics?.totalPlaces?.toLocaleString()}
              change={9.8}
              changeType="positive"
              icon={Globe}
              color="orange"
            />
            <MetricCard
              title="Total Views"
              value={analyticsData.overviewMetrics?.totalViews?.toLocaleString()}
              change={18.5}
              changeType="positive"
              icon={Eye}
              color="blue"
            />
            <MetricCard
              title="Total Likes"
              value={analyticsData.overviewMetrics?.totalLikes?.toLocaleString()}
              change={11.2}
              changeType="positive"
              icon={ThumbsUp}
              color="green"
            />
            <MetricCard
              title="Total Saves"
              value={analyticsData.overviewMetrics?.totalSaves?.toLocaleString()}
              change={22.1}
              changeType="positive"
              icon={Bookmark}
              color="purple"
            />
            <MetricCard
              title="Engagement Rate"
              value={`${analyticsData.overviewMetrics?.engagementRate}%`}
              change={3.2}
              changeType="positive"
              icon={TrendingUp}
              color="orange"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Growth Trends */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center">
                  <TrendingUp className="mr-2" size={20} />
                  Growth Trends
                </h3>
                <Filter size={16} className="text-muted-foreground" />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={analyticsData.growthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="users" fill="#8884d8" name="Users" />
                  <Line type="monotone" dataKey="videos" stroke="#ff7300" name="Videos" />
                  <Line type="monotone" dataKey="itineraries" stroke="#82ca9d" name="Itineraries" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Content Distribution */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold flex items-center">
                  <PieChartIcon className="mr-2" size={20} />
                  Content Distribution
                </h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={analyticsData.contentDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {analyticsData.contentDistribution?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Real-time Activity & Top Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Real-time Activity */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Activity className="mr-2" size={20} />
                Real-time Activity
              </h3>
              <div className="space-y-3">
                {analyticsData.realTimeActivity?.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className={`p-2 rounded-full ${
                      activity.type === 'video_upload' ? 'bg-blue-100 text-blue-600' :
                      activity.type === 'itinerary_save' ? 'bg-purple-100 text-purple-600' :
                      activity.type === 'place_review' ? 'bg-green-100 text-green-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      {activity.type === 'video_upload' && <Play size={14} />}
                      {activity.type === 'itinerary_save' && <Bookmark size={14} />}
                      {activity.type === 'place_review' && <Star size={14} />}
                      {activity.type === 'comment_post' && <MessageCircle size={14} />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {activity.user} {activity.type.replace('_', ' ')}d "{activity.content}"
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Metrics */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Monitor className="mr-2" size={20} />
                Platform Performance
              </h3>
              <div className="space-y-4">
                {analyticsData.engagementData?.map((platform, index) => (
                  <div key={platform.platform} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded ${
                        platform.platform === 'Web' ? 'bg-blue-100 text-blue-600' :
                        platform.platform === 'Mobile' ? 'bg-green-100 text-green-600' :
                        'bg-purple-100 text-purple-600'
                      }`}>
                        {platform.platform === 'Web' && <Monitor size={16} />}
                        {platform.platform === 'Mobile' && <Smartphone size={16} />}
                        {platform.platform === 'Tablet' && <Smartphone size={16} />}
                      </div>
                      <div>
                        <p className="font-medium">{platform.platform}</p>
                        <p className="text-sm text-muted-foreground">{platform.sessions.toLocaleString()} sessions</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{platform.duration} min</p>
                      <p className="text-sm text-muted-foreground">{platform.bounceRate}% bounce</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Videos */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Play className="mr-2" size={20} />
                Top Performing Videos
              </h3>
              <div className="space-y-3">
                {analyticsData.topVideos?.map((video, index) => (
                  <div key={video.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium line-clamp-1">{video.title}</p>
                        <div className="flex space-x-2 text-xs text-muted-foreground">
                          <span>{video.views.toLocaleString()} views</span>
                          <span>{video.likes} likes</span>
                          <span>{video.saves} saves</span>
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center text-sm ${
                      video.growth >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {video.growth >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                      <span className="ml-1">{Math.abs(video.growth)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Itineraries */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <MapPin className="mr-2" size={20} />
                Popular Itineraries
              </h3>
              <div className="space-y-3">
                {analyticsData.topItineraries?.map((itinerary, index) => (
                  <div key={itinerary.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-purple-600 text-white rounded-full text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium line-clamp-1">{itinerary.title}</p>
                        <div className="flex space-x-2 text-xs text-muted-foreground">
                          <span>{itinerary.views.toLocaleString()} views</span>
                          <span>{itinerary.saves} saves</span>
                          <span className="flex items-center">
                            <Star size={12} className="mr-1 fill-yellow-400 text-yellow-400" />
                            {itinerary.vibeRating}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vibe Rating Distribution */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-lg font-semibold mb-4">Vibe Rating Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.vibeRatingDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="rating" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Demographics */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4">User Age Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={analyticsData.userDemographics}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="age" />
                  <PolarRadiusAxis />
                  <Radar name="Users" dataKey="users" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  <Radar name="Engagement" dataKey="engagement" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Device Usage */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold mb-4">Device Usage</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={analyticsData.deviceUsage}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ device, percentage }) => `${device}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {analyticsData.deviceUsage?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#0088FE', '#00C49F', '#FFBB28'][index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Geographic Tab */}
      {activeTab === 'geographic' && (
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-lg font-semibold mb-4">Geographic Distribution</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={analyticsData.geographicData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="country" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="users" name="Users" fill="#8884d8" />
                <Bar dataKey="sessions" name="Sessions" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Quick Actions Footer */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-all hover:scale-105">
            <Download className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">Export Report</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-all hover:scale-105">
            <Calendar className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">Schedule Report</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-all hover:scale-105">
            <Zap className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">Real-time Monitor</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-border rounded-lg hover:bg-muted transition-all hover:scale-105">
            <BarChart3 className="h-6 w-6 text-primary mb-2" />
            <span className="text-sm font-medium">Advanced Analytics</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;