import { useState } from "react";

export default function TrailNavTabs({ tabs = ["Videos", "About"] }) {
  const [activeTab, setActiveTab] = useState("Videos");

  return (
    <div className="border-b border-border mb-6 px-4 md:px-8">
      <div className="flex space-x-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 font-medium transition-colors ${
              activeTab === tab
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
