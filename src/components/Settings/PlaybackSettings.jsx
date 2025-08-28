import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "../ui/switch";
export default function PlaybackSettings() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Playback & Streaming</h2>
      <div className="flex flex-col gap-4 max-w-md">
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Default Video Quality" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="auto">Auto</SelectItem>
            <SelectItem value="1080p">1080p</SelectItem>
            <SelectItem value="720p">720p</SelectItem>
            <SelectItem value="480p">480p</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex justify-between items-center">
          <span>Autoplay Next Video</span>
          <Switch defaultChecked />
        </div>
        <div className="flex justify-between items-center">
          <span>Show Subtitles by default</span>
          <Switch />
        </div>
      </div>
    </section>
  );
}
