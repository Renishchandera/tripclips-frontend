// components/admin/AdminVideos.jsx
import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, Eye, ThumbsUp, Clock, Trash2, Edit, Ban } from 'lucide-react';

const AdminVideos = () => {
  const [videos, setVideos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedVideos, setSelectedVideos] = useState([]);

  useEffect(() => {
    // Mock data - replace with API call
    setVideos([
      {
        id: 1,
        title: 'Mountain Hiking Adventure',
        author: 'john_adventurer',
        views: 15420,
        likes: 1245,
        duration: '12:34',
        status: 'published',
        uploadDate: '2024-01-15',
        thumbnail: '/api/placeholder/160/90'
      },
      {
        id: 2,
        title: 'Beach Camping Guide',
        author: 'sarah_travels',
        views: 8920,
        likes: 567,
        duration: '08:45',
        status: 'pending',
        uploadDate: '2024-01-14',
        thumbnail: '/api/placeholder/160/90'
      },
      {
        id: 3,
        title: 'City Exploration Vlog',
        author: 'mike_explorer',
        views: 23410,
        likes: 1890,
        duration: '15:20',
        status: 'published',
        uploadDate: '2024-01-13',
        thumbnail: '/api/placeholder/160/90'
      }
    ]);
  }, []);

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || video.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const toggleSelectVideo = (videoId) => {
    setSelectedVideos(prev =>
      prev.includes(videoId)
        ? prev.filter(id => id !== videoId)
        : [...prev, videoId]
    );
  };

  const selectAllVideos = () => {
    setSelectedVideos(filteredVideos.map(video => video.id));
  };

  const deselectAllVideos = () => {
    setSelectedVideos([]);
  };

  const bulkAction = (action) => {
    console.log(`Performing ${action} on videos:`, selectedVideos);
    // Implement bulk actions
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Video Management</h1>
          <p className="text-muted-foreground mt-1">Manage and moderate all videos</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <input
            type="text"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Bulk Actions */}
      {selectedVideos.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <span className="text-sm font-medium">
            {selectedVideos.length} video(s) selected
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => bulkAction('approve')}
              className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
            >
              Approve
            </button>
            <button
              onClick={() => bulkAction('reject')}
              className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
            >
              Reject
            </button>
            <button
              onClick={() => bulkAction('delete')}
              className="px-3 py-1 bg-destructive text-destructive-foreground rounded text-sm hover:bg-destructive/90"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Videos Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedVideos.length === filteredVideos.length && filteredVideos.length > 0}
                    onChange={(e) => e.target.checked ? selectAllVideos() : deselectAllVideos()}
                    className="rounded border-border"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Video
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Stats
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredVideos.map((video) => (
                <tr key={video.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedVideos.includes(video.id)}
                      onChange={() => toggleSelectVideo(video.id)}
                      className="rounded border-border"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-16 h-9 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium text-sm line-clamp-1">{video.title}</p>
                        <p className="text-xs text-muted-foreground">{video.duration}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm">{video.author}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Eye size={14} />
                        <span>{video.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <ThumbsUp size={14} />
                        <span>{video.likes.toLocaleString()}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      video.status === 'published' ? 'bg-green-100 text-green-800' :
                      video.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {video.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{video.uploadDate}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-1 hover:bg-muted rounded transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-1 hover:bg-muted rounded transition-colors">
                        <Ban size={16} />
                      </button>
                      <button className="p-1 hover:bg-muted rounded transition-colors text-destructive">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminVideos;