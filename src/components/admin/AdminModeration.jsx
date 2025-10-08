// components/admin/AdminModeration.jsx
import React, { useState, useEffect } from 'react';
import { Flag, Eye, Trash2, CheckCircle, XCircle, MessageCircle, User, Clock, AlertTriangle } from 'lucide-react';

const AdminModeration = () => {
  const [reports, setReports] = useState([]);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('pending');

  useEffect(() => {
    // Mock data - replace with API call
    setReports([
      {
        id: 1,
        type: 'video',
        reason: 'Inappropriate content',
        severity: 'high',
        status: 'pending',
        reportedBy: 'user123',
        reportedItem: 'Mountain Hiking Adventure',
        reportedUserId: 'john_adventurer',
        description: 'Video contains explicit content not suitable for all audiences',
        timestamp: '2024-01-15 14:30',
        evidence: ['/api/placeholder/400/300']
      },
      {
        id: 2,
        type: 'comment',
        reason: 'Harassment',
        severity: 'medium',
        status: 'pending',
        reportedBy: 'user456',
        reportedItem: 'Great video but...',
        reportedUserId: 'commenter789',
        description: 'User is making personal attacks in comments',
        timestamp: '2024-01-15 13:15',
        evidence: ['/api/placeholder/400/300']
      },
      {
        id: 3,
        type: 'user',
        reason: 'Spam account',
        severity: 'low',
        status: 'resolved',
        reportedBy: 'moderator001',
        reportedItem: 'spam_user_123',
        reportedUserId: 'spam_user_123',
        description: 'Account posting spam links repeatedly',
        timestamp: '2024-01-14 16:45',
        evidence: ['/api/placeholder/400/300']
      }
    ]);
  }, []);

  const filteredReports = reports.filter(report => {
    const matchesType = selectedType === 'all' || report.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || report.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  const handleApprove = (reportId) => {
    setReports(reports.map(report => 
      report.id === reportId ? { ...report, status: 'resolved' } : report
    ));
  };

  const handleReject = (reportId) => {
    setReports(reports.map(report => 
      report.id === reportId ? { ...report, status: 'rejected' } : report
    ));
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return <Eye size={16} />;
      case 'comment': return <MessageCircle size={16} />;
      case 'user': return <User size={16} />;
      default: return <Flag size={16} />;
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Content Moderation</h1>
          <p className="text-muted-foreground mt-1">Review and manage reported content</p>
        </div>
        <div className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-yellow-500" />
          <span className="text-sm font-medium">
            {reports.filter(r => r.status === 'pending').length} pending reports
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Types</option>
          <option value="video">Videos</option>
          <option value="comment">Comments</option>
          <option value="user">Users</option>
        </select>
        
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.map((report) => (
          <div key={report.id} className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  report.type === 'video' ? 'bg-blue-100 text-blue-600' :
                  report.type === 'comment' ? 'bg-green-100 text-green-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {getTypeIcon(report.type)}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{report.reportedItem}</h3>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(report.severity)}`}>
                      {report.severity} severity
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-sm text-muted-foreground flex items-center">
                <Clock size={14} className="mr-1" />
                {report.timestamp}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Report Details */}
              <div className="lg:col-span-2 space-y-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-1">Reason</h4>
                  <p className="font-medium">{report.reason}</p>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-1">Description</h4>
                  <p className="text-sm">{report.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-1">Reported By</h4>
                    <p className="text-sm">{report.reportedBy}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-1">Reported User</h4>
                    <p className="text-sm">{report.reportedUserId}</p>
                  </div>
                </div>
              </div>

              {/* Evidence and Actions */}
              <div className="space-y-4">
                {/* Evidence */}
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">Evidence</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {report.evidence.map((evidence, index) => (
                      <img
                        key={index}
                        src={evidence}
                        alt={`Evidence ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg border border-border"
                      />
                    ))}
                  </div>
                </div>

                {/* Actions */}
                {report.status === 'pending' && (
                  <div className="flex space-x-2 pt-4">
                    <button
                      onClick={() => handleApprove(report.id)}
                      className="flex-1 py-2 px-3 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center"
                    >
                      <CheckCircle size={16} className="mr-1" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(report.id)}
                      className="flex-1 py-2 px-3 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors flex items-center justify-center"
                    >
                      <XCircle size={16} className="mr-1" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <div className="text-center py-12">
          <Flag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground">No reports found</h3>
          <p className="text-muted-foreground mt-1">All clear! No reports match your current filters.</p>
        </div>
      )}
    </div>
  );
};

export default AdminModeration;