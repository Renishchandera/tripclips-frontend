import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router";
import { useAppSelector } from "./hooks/redux";
import { 
  User, 
  Mail, 
  Calendar, 
  Users, 
  Video, 
  BarChart3, 
  Edit3, 
  Crown,
  Shield,
  Globe
} from "lucide-react";

export default function AccountInfo() {
  const navigate = useNavigate(); 
  const { user: currentUserInfo } = useAppSelector((state) => state.auth);
  
  const handleEditClick = () => {
    navigate("/settings?tab=account");
  };

  const handleAnalyticsClick = () => {
    navigate("/analytics");
  };

  // Calculate member duration
  const getMemberDuration = () => {
    if (!currentUserInfo?.createdAt) return "N/A";
    
    const joinDate = new Date(currentUserInfo.createdAt);
    const now = new Date();
    const diffTime = Math.abs(now - joinDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffMonths / 12);
    
    if (diffYears > 0) {
      return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
    } else if (diffMonths > 0) {
      return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
    } else {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRoleBadgeVariant = (role) => {
    switch (role) {
      case 'admin': return 'destructive';
      case 'creator': return 'default';
      default: return 'secondary';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <Shield className="h-4 w-4" />;
      case 'creator': return <Crown className="h-4 w-4" />;
      default: return <User className="h-4 w-4" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto p-6">
      {/* Left Column - Profile Overview */}
      <div className="lg:col-span-1 space-y-6">
        {/* Profile Card */}
        <Card className="border-2 border-muted/50 hover:border-muted/80 transition-colors">
          <CardHeader className="text-center pb-4">
            <div className="relative mx-auto mb-4">
              <img
                src={currentUserInfo?.avatarUrl || "/default-avatar.png"}
                alt="Profile"
                className="w-24 h-24 rounded-full border-4 border-background shadow-lg mx-auto"
              />
              {currentUserInfo?.role === 'admin' && (
                <div className="absolute -top-2 -right-2">
                  <Badge variant="destructive" className="flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    Admin
                  </Badge>
                </div>
              )}
            </div>
            <CardTitle className="text-xl">{currentUserInfo?.username || "Default Username"}</CardTitle>
            <CardDescription className="flex items-center justify-center gap-2">
              {getRoleIcon(currentUserInfo?.role)}
              <span className="capitalize">{currentUserInfo?.role || "user"}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subscribers</span>
              <span className="font-semibold flex items-center gap-1">
                <Users className="h-4 w-4" />
                {currentUserInfo?.subscribersCount?.toLocaleString() || 0}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Videos</span>
              <span className="font-semibold flex items-center gap-1">
                <Video className="h-4 w-4" />
                {currentUserInfo?.videosCount?.toLocaleString() || 0}
              </span>
            </div>
            <div className="pt-4 space-y-3">
              <Button 
                onClick={handleEditClick} 
                className="w-full flex items-center gap-2"
                variant="outline"
              >
                <Edit3 className="h-4 w-4" />
                Edit Profile
              </Button>
              <Button 
                onClick={handleAnalyticsClick} 
                className="w-full flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                View Analytics
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="border-2 border-muted/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Quick Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
              <span className="text-sm text-muted-foreground">Engagement Rate</span>
              <Badge variant="outline">{(currentUserInfo?.subscribersCount / (currentUserInfo?.videosCount || 1) * 100).toFixed(1)}%</Badge>
            </div>
            <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
              <span className="text-sm text-muted-foreground">Content Frequency</span>
              <Badge variant="outline">
                {currentUserInfo?.videosCount > 10 ? 'High' : 
                 currentUserInfo?.videosCount > 5 ? 'Medium' : 'Low'}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column - Detailed Information */}
      <div className="lg:col-span-2 space-y-6">
        {/* Account Information */}
        <Card className="border-2 border-muted/50 hover:border-muted/80 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Account Information
            </CardTitle>
            <CardDescription>
              Your personal and channel details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Username
                </label>
                <div className="p-3 border rounded-lg bg-muted/30 text-foreground font-medium">
                  {currentUserInfo?.username || "Default Username"}
                </div>
              </div>
               <div className="space-y-2">
                <label className="block text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Display Name
                </label>
                <div className="p-3 border rounded-lg bg-muted/30 text-foreground font-medium">
                  {currentUserInfo?.displayName || "Default Username"}
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Address
                </label>
                <div className="p-3 border rounded-lg bg-muted/30 text-foreground">
                  {currentUserInfo?.email || "user@example.com"}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Channel Description
              </label>
              <div className="p-4 border rounded-lg bg-muted/30 text-foreground min-h-[100px] whitespace-pre-wrap">
                {currentUserInfo?.channelDescription || "No channel description yet. Add one to tell viewers about your content!"}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Member Since
                </label>
                <div className="p-3 border rounded-lg bg-muted/30 text-foreground">
                  <div className="font-medium">{formatDate(currentUserInfo?.createdAt)}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {getMemberDuration()}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Last Updated
                </label>
                <div className="p-3 border rounded-lg bg-muted/30 text-foreground">
                  <div className="font-medium">{formatDate(currentUserInfo?.updatedAt)}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Profile activity
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Channel Performance */}
        {/* <Card className="border-2 border-muted/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Channel Performance
            </CardTitle>
            <CardDescription>
              Overview of your channel's growth and engagement
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-primary/10 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {currentUserInfo?.subscribersCount || 0}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Subscribers</div>
              </div>
              <div className="text-center p-4 bg-blue-500/10 rounded-lg">
                <div className="text-2xl font-bold text-blue-500">
                  {currentUserInfo?.videosCount || 0}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Videos</div>
              </div>
              <div className="text-center p-4 bg-green-500/10 rounded-lg">
                <div className="text-2xl font-bold text-green-500">
                  {Math.floor((currentUserInfo?.subscribersCount || 0) / ((currentUserInfo?.videosCount || 0) || 1))}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Subs/Video</div>
              </div>
              <div className="text-center p-4 bg-purple-500/10 rounded-lg">
                <div className="text-2xl font-bold text-purple-500">
                  {getMemberDuration().split(' ')[0]}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Active</div>
              </div>
            </div>
          </CardContent>
        </Card> */}

        {/* Quick Actions */}
        <Card className="border-2 border-muted/50">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Manage your channel quickly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* <Button 
                variant="outline" 
                className="h-16 flex flex-col items-center justify-center gap-2"
                onClick={() => navigate("/upload")}
              >
                <Video className="h-5 w-5" />
                <span>Upload Video</span>
              </Button> */}
              {/* <Button 
                variant="outline" 
                className="h-16 flex flex-col items-center justify-center gap-2"
                onClick={handleAnalyticsClick}
              >
                <BarChart3 className="h-5 w-5" />
                <span>Analytics</span>
              </Button> */}
              <Button 
                variant="outline" 
                className="h-16 flex flex-col items-center justify-center gap-2"
                onClick={() => navigate("/settings")}
              >
                <Edit3 className="h-5 w-5" />
                <span>Settings</span>
              </Button>
              {/* <Button 
                variant="outline" 
                className="h-16 flex flex-col items-center justify-center gap-2"
                onClick={() => navigate("/my-trail")}
              >
                <Users className="h-5 w-5" />
                <span>My Trail</span>
              </Button> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}