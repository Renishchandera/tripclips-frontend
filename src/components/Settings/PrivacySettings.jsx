import { Switch } from "@/components/ui/switch";

export default function PrivacySettings() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Privacy & Security</h2>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <span>Enable Two-Factor Authentication</span>
          <Switch defaultChecked />
        </div>
        <div className="flex justify-between items-center">
          <span>Show Online Status</span>
          <Switch />
        </div>
        <div className="flex justify-between items-center">
          <span>Login Alerts</span>
          <Switch defaultChecked />
        </div>
      </div>
    </section>
  );
}
