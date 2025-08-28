import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectTrigger, SelectValue, SelectItem, SelectContent } from "@radix-ui/react-select";

export default function AppearanceSettings() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Appearance</h2>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span>Theme:</span>
          <RadioGroup defaultValue="light" className="flex gap-2">
            <RadioGroupItem value="light" id="light" />
            <label htmlFor="light">Light</label>
            <RadioGroupItem value="dark" id="dark" />
            <label htmlFor="dark">Dark</label>
            <RadioGroupItem value="system" id="system" />
            <label htmlFor="system">System</label>
          </RadioGroup>
        </div>
        <div className="flex items-center gap-4">
          <span>Font Size:</span>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Medium" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Small</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="large">Large</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}
