import { Button } from "@/components/ui/button";

export default function DangerZone() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold text-red-600">Danger Zone</h2>
      <p className="text-muted-foreground">
        Be careful! Actions in this section are irreversible.
      </p>

      {/* Delete Account */}
      <div className="p-4 bg-card rounded-xl shadow flex flex-col gap-4">
        <span className="font-medium text-red-600">Delete Account</span>
        <p className="text-muted-foreground text-sm">
          Deleting your account will permanently remove all videos, history, and subscriptions. This cannot be undone.
        </p>
        <Button size="sm" variant="destructive">
          Delete Account
        </Button>
      </div>

      {/* Logout Everywhere */}
      <div className="p-4 bg-card rounded-xl shadow flex flex-col gap-4">
        <span className="font-medium text-red-600">Logout from all devices</span>
        <p className="text-muted-foreground text-sm">
          Log out from all other devices and sessions.
        </p>
        <Button size="sm" variant="destructive">
          Logout Everywhere
        </Button>
      </div>
    </section>
  );
}
