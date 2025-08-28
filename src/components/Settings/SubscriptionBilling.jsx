import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";

export default function SubscriptionBilling() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Subscription & Billing</h2>
      <p className="text-muted-foreground">
        Manage your subscription plan and payment methods.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Plan Info */}
        <div className="p-4 bg-card rounded-xl shadow flex flex-col gap-2">
          <span className="font-medium">Current Plan:</span>
          <span className="text-foreground">Pro Traveler</span>
          <Button size="sm" className="mt-2">Change Plan</Button>
        </div>

        {/* Payment Info */}
        <div className="p-4 bg-card rounded-xl shadow flex flex-col gap-2">
          <span className="font-medium">Payment Method:</span>
          <span className="text-foreground">**** **** **** 4242 (Visa)</span>
          <Button size="sm" className="mt-2">Update Payment</Button>
        </div>

        {/* Billing History */}
        <div className="p-4 bg-card rounded-xl shadow md:col-span-2">
          <span className="font-medium">Billing History:</span>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>Aug 2025 - Pro Traveler - $19.99</li>
            <li>Jul 2025 - Pro Traveler - $19.99</li>
            <li>Jun 2025 - Pro Traveler - $19.99</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
