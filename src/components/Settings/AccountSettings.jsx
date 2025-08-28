import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";

export default function AccountSettings() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Account Information</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Username" placeholder="Your username" />
        <Input label="Email" placeholder="you@example.com" />
        <Input label="Change Password" type="password" placeholder="••••••••" />
        <Input label="Profile Photo URL" placeholder="https://..." />
      </div>
      <Button className="mt-2">Save Changes</Button>
    </section>
  );
}
