import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function AccountInfo() {
  return (
    <section className="space-y-4 max-w-md">
      <h2 className="text-xl font-semibold text-foreground">Account Settings</h2>
      
      <div className="space-y-2">
        <label className="block text-sm text-muted-foreground">Display Name</label>
        <Input type="text" placeholder="Your display name" />
      </div>

      <div className="space-y-2">
        <label className="block text-sm text-muted-foreground">Email</label>
        <Input type="email" placeholder="you@example.com" />
      </div>

      <div className="space-y-2">
        <label className="block text-sm text-muted-foreground">Password</label>
        <Input type="password" placeholder="********" />
      </div>

      <Button variant="default" className="mt-2">
        Save Changes
      </Button>
    </section>
  );
}
