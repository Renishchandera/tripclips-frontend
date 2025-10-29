// src/components/places/BulkUpload.jsx
import React, { useState } from 'react';
import { Upload, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function BulkUpload({ onUpload }) {
  const [jsonInput, setJsonInput] = useState('');

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target.result;
        if (file.type === 'application/json') {
          setJsonInput(content);
        } else {
          // Handle CSV conversion
          const lines = content.split('\n');
          const headers = lines[0].split(',');
          const places = lines.slice(1).map(line => {
            const values = line.split(',');
            return headers.reduce((obj, header, index) => {
              obj[header.trim()] = values[index]?.trim() || '';
              return obj;
            }, {});
          }).filter(place => place.name);
          setJsonInput(JSON.stringify(places, null, 2));
        }
      } catch (error) {
        toast('Failed to parse file');
      }
    };
    reader.readAsText(file);
  };

  const handleJsonUpload = () => {
    try {
      const places = JSON.parse(jsonInput);
      if (!Array.isArray(places)) {
        throw new Error('JSON must be an array of places');
      }
      onUpload(places);
    } catch (error) {
      toast( error.message);
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        name: "Eiffel Tower",
        type: "landmark",
        categories: ["attraction", "landmark"],
        coordinates: {
          latitude: 48.8584,
          longitude: 2.2945,
          accuracy: "approximate"
        },
        address: {
          formatted: "Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France"
        },
        description: "Iconic iron tower in Paris...",
        shortDescription: "Famous Parisian landmark",
        mainImage: "https://example.com/eiffel.jpg",
        images: [
          {
            url: "https://example.com/eiffel1.jpg",
            caption: "Day view"
          }
        ],
        pricing: {
          level: "moderate",
          currency: "EUR"
        },
        duration: {
          suggested: "2-3 hours",
          min: 60,
          max: 180
        },
        tags: ["landmark", "paris", "architecture"]
      }
    ];

    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'places-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* File Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload File
            </CardTitle>
            <CardDescription>
              Upload JSON or CSV file with place data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <input
                type="file"
                accept=".json,.csv"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Label htmlFor="file-upload" className="cursor-pointer">
                <Button variant="outline" asChild>
                  <span>Choose File</span>
                </Button>
              </Label>
              <p className="text-sm text-gray-600 mt-2">
                Supports JSON and CSV formats
              </p>
            </div>
          </CardContent>
        </Card>

        {/* JSON Input */}
        <Card>
          <CardHeader>
            <CardTitle>JSON Input</CardTitle>
            <CardDescription>
              Paste JSON array of places directly
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder='[{"name": "Place Name", "type": "landmark", ...}]'
              rows={12}
              className="font-mono text-sm"
            />
            <Button onClick={handleJsonUpload} disabled={!jsonInput.trim()}>
              Upload JSON Data
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Template Download */}
      <Card>
        <CardHeader>
          <CardTitle>Get Started</CardTitle>
          <CardDescription>
            Download our template to ensure proper data format
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={downloadTemplate} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download JSON Template
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}