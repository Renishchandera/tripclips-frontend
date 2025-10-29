// src/components/places/SampleDataGenerator.jsx
import React from 'react';
import { Sparkles, Zap, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SampleDataGenerator({ onGenerate }) {
  const sampleOptions = [
    { count: 5, label: 'Quick Test', description: '5 sample places for quick testing' },
    { count: 20, label: 'Small Dataset', description: '20 diverse places for development' },
    { count: 50, label: 'Full Dataset', description: '50 comprehensive places for production' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sampleOptions.map((option) => (
          <Card key={option.count} className="text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                {option.count === 5 && <Zap className="h-5 w-5 text-yellow-500" />}
                {option.count === 20 && <Sparkles className="h-5 w-5 text-blue-500" />}
                {option.count === 50 && <Database className="h-5 w-5 text-green-500" />}
                {option.label}
              </CardTitle>
              <CardDescription>{option.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => onGenerate(option.count)}
                variant={option.count === 20 ? "default" : "outline"}
                className="w-full"
              >
                Generate {option.count} Places
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What's Included?</CardTitle>
          <CardDescription>
            Sample data includes realistic places with complete information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Complete location data
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Multiple high-quality images
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Detailed descriptions
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Pricing information
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Opening hours
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Various place types
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Geographic diversity
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Tags and categories
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}