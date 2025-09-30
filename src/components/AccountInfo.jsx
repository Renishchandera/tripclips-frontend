import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useNavigate } from "react-router";

export default function AccountInfo({ currentUserInfo }) {
        const navigate = useNavigate(); 
    const handleEditClick = () => {
      console.log("Edit Profile Clicked");
      // Navigate to account settings page
      navigate("/settings?tab=account");
    }



  return (
    <section className="space-y-6 max-w-md">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Account Information</h2>
        <Button variant="outline" onClick={handleEditClick}>
          Edit Profile
        </Button>
      </div>
      
      <div className="space-y-6 p-6 border rounded-lg bg-card">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-muted-foreground">Display Name</label>
          <div className="p-3 border rounded-md bg-muted/50 text-foreground">
            {currentUserInfo?.username || "Default Username"}
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-muted-foreground">Trail Description</label>
          <div className="p-3 border rounded-md bg-muted/50 text-foreground min-h-[80px]">
            {currentUserInfo?.channelDescription || "This is my trail description."}
          </div>
        </div>

        {/* <div className="space-y-2">
          <label className="block text-sm font-medium text-muted-foreground">Email</label>
          <div className="p-3 border rounded-md bg-muted/50 text-foreground">
            {currentUserInfo?.email || "user@example.com"}
          </div>
        </div> */}

        <div className="space-y-2">
          <label className="block text-sm font-medium text-muted-foreground">Member Since</label>
          <div className="p-3 border rounded-md bg-muted/50 text-foreground">
            {currentUserInfo?.joinDate || "Error fetching date ❌"} 
            {/* total time till join date*/}
            {` (${Math.floor((new Date() - new Date(currentUserInfo?.joinDate)) / (1000 * 60 * 60 * 24 * 30))} months ago)`}

          </div>
        </div>
      </div>
    </section>
  );
}