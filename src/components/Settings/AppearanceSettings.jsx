"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Monitor, Check } from "lucide-react";

export default function AppearanceSettings() {
  const { theme, setTheme } = useTheme();

  const themeOptions = [
    { 
      value: "light", 
      label: "Light", 
      icon: Sun, 
      description: "Bright theme for daytime browsing" 
    },
    { 
      value: "dark", 
      label: "Dark", 
      icon: Moon, 
      description: "Dark theme for comfortable viewing" 
    },
    { 
      value: "system", 
      label: "System", 
      icon: Monitor, 
      description: "Follow your device's theme" 
    },
  ];

  return (
    <section className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground">Appearance</h1>
        <p className="text-muted-foreground">
          Customize how TripClips looks and feels to you
        </p>
      </div>

      {/* Theme Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Theme</CardTitle>
          <CardDescription>
            Choose your preferred theme for the application
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = theme === option.value;
              
              return (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={`flex items-start gap-4 p-4 rounded-lg border text-left transition-all hover:bg-muted/50 ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border bg-background"
                  }`}
                >
                  <div className={`p-2 rounded-md ${
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">
                        {option.label}
                      </span>
                      {isSelected && (
                        <Check className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Placeholder for Future Features */}
      <Card className="opacity-60">
        <CardHeader>
          <CardTitle className="text-lg">More Appearance Options</CardTitle>
          <CardDescription>
            Additional customization options coming soon
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm text-muted-foreground">
            <div className="flex items-center justify-between p-3 rounded-lg border border-dashed border-muted">
              <div>
                <Label className="font-medium">Font Size</Label>
                <p className="text-xs mt-1">Adjust text size across the app</p>
              </div>
              <span className="text-xs px-2 py-1 bg-muted rounded">Coming Soon</span>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg border border-dashed border-muted">
              <div>
                <Label className="font-medium">Layout Density</Label>
                <p className="text-xs mt-1">Choose between compact or comfortable spacing</p>
              </div>
              <span className="text-xs px-2 py-1 bg-muted rounded">Coming Soon</span>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg border border-dashed border-muted">
              <div>
                <Label className="font-medium">Color Accent</Label>
                <p className="text-xs mt-1">Customize the primary color theme</p>
              </div>
              <span className="text-xs px-2 py-1 bg-muted rounded">Coming Soon</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}