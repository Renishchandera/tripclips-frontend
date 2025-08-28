import { Switch } from "@/components/ui/switch";

export default function NotificationsSettings() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Notifications</h2>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <span>Email Notifications</span>
          <Switch defaultChecked />
        </div>
        <div className="flex justify-between items-center">
          <span>Push Notifications</span>
          <Switch />
        </div>
        <div className="flex justify-between items-center">
          <span>SMS Notifications</span>
          <Switch />
        </div>
      </div>
    </section>
  );
}
