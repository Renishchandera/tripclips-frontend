// src/components/pages/CreatePlacePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  Plus, 
  Upload, 
  MapPin, 
  Clock, 
  DollarSign, 
  Wifi, 
  Star,
  Loader2,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import PlaceForm from '@/components/places/PlaceForm';
import BulkUpload from '@/components/places/BulkUpload';
import SampleDataGenerator from '@/components/places/SampleDataGenerator';
import { placeService } from '../services/placeService';
import { toast } from 'sonner';

export default function CreatePlacePage() {
  const [activeTab, setActiveTab] = useState('single');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, message: '' });
  const navigate = useNavigate();

  const handleSinglePlaceSubmit = async (placeData) => {
    try {
      setLoading(true);
      setProgress({ current: 1, total: 1, message: 'Creating place...' });
      
      const createdPlace = await placeService.createPlace(placeData);
      
      toast.success(
       'Place created successfully');
      
      navigate(`/places/${createdPlace._id}`);
    } catch (error) {
      toast.error( error.response?.data?.message || 'Failed to create place',
        );
    } finally {
      setLoading(false);
      setProgress({ current: 0, total: 0, message: '' });
    }
  };

  const handleBulkUpload = async (places) => {
    try {
      setLoading(true);
      setProgress({ current: 0, total: places.length, message: 'Starting bulk upload...' });
      
      let successCount = 0;
      let errorCount = 0;
      
      for (let i = 0; i < places.length; i++) {
        setProgress({ 
          current: i + 1, 
          total: places.length, 
          message: `Uploading place ${i + 1} of ${places.length}: ${places[i].name}` 
        });
        
        try {
          await placeService.createPlace(places[i]);
          successCount++;
        } catch (error) {
          console.error(`Failed to create place ${places[i].name}:`, error);
          errorCount++;
        }
        
        // Small delay to avoid overwhelming the server
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      toast.success(`Successfully created ${successCount} places. ${errorCount} failed.`);
      
    } catch (error) {
      toast('Failed to process bulk upload');
    } finally {
      setLoading(false);
      setProgress({ current: 0, total: 0, message: '' });
    }
  };

  const handleGenerateSampleData = async (count) => {
    try {
      setLoading(true);
      setProgress({ current: 0, total: count, message: 'Generating sample data...' });
      
      const samplePlaces = generateSamplePlaces(count);
      
      let successCount = 0;
      
      for (let i = 0; i < samplePlaces.length; i++) {
        setProgress({ 
          current: i + 1, 
          total: samplePlaces.length, 
          message: `Creating sample place ${i + 1} of ${samplePlaces.length}` 
        });
        
        try {
          await placeService.createPlace(samplePlaces[i]);
          successCount++;
        } catch (error) {
          console.error(`Failed to create sample place:`, error);
        }
        
        await new Promise(resolve => setTimeout(resolve, 150));
      }
      
      toast(`Successfully generated ${successCount} sample places`);
      
    } catch (error) {
      toast('Failed to generate sample data');
    } finally {
      setLoading(false);
      setProgress({ current: 0, total: 0, message: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Add New Places
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Contribute to our growing collection of amazing destinations. 
            Add single places or seed the database with multiple entries.
          </p>
        </div>

        {/* Progress Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="w-96">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <div>
                    <p className="font-semibold">Processing...</p>
                    <p className="text-sm text-gray-600">{progress.message}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: progress.total > 0 ? `${(progress.current / progress.total) * 100}%` : '0%' 
                    }}
                  />
                </div>
                <p className="text-sm text-gray-600 text-center mt-2">
                  {progress.current} of {progress.total}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
            <TabsTrigger value="single" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Single Place
            </TabsTrigger>
            <TabsTrigger value="bulk" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Bulk Upload
            </TabsTrigger>
            <TabsTrigger value="sample" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Sample Data
            </TabsTrigger>
          </TabsList>

          <TabsContent value="single">
            <Card>
              <CardHeader>
                <CardTitle>Create Single Place</CardTitle>
                <CardDescription>
                  Add a new place with detailed information including location, description, and amenities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PlaceForm onSubmit={handleSinglePlaceSubmit} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bulk">
            <Card>
              <CardHeader>
                <CardTitle>Bulk Upload</CardTitle>
                <CardDescription>
                  Upload multiple places at once using JSON format or CSV file.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BulkUpload onUpload={handleBulkUpload} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sample">
            <Card>
              <CardHeader>
                <CardTitle>Generate Sample Data</CardTitle>
                <CardDescription>
                  Quickly seed the database with realistic sample places for testing and development.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SampleDataGenerator onGenerate={handleGenerateSampleData} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">50+</p>
                  <p className="text-sm text-gray-600">Places Added</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Clock className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">24/7</p>
                  <p className="text-sm text-gray-600">Availability</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <ImageIcon className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">100+</p>
                  <p className="text-sm text-gray-600">Images</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Wifi className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">95%</p>
                  <p className="text-sm text-gray-600">Accuracy</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Helper function to generate sample places
function generateSamplePlaces(count) {
  const samplePlaces = [];
  const placeTypes = [
    'attraction', 'landmark', 'museum', 'park', 'beach', 'temple', 
    'restaurant', 'cafe', 'viewpoint', 'hiking_trail'
  ];
  
  const cities = [
    { name: 'Paris', lat: 48.8566, lng: 2.3522 },
    { name: 'Tokyo', lat: 35.6762, lng: 139.6503 },
    { name: 'New York', lat: 40.7128, lng: -74.0060 },
    { name: 'London', lat: 51.5074, lng: -0.1278 },
    { name: 'Sydney', lat: -33.8688, lng: 151.2093 },
  ];

  for (let i = 1; i <= count; i++) {
    const city = cities[Math.floor(Math.random() * cities.length)];
    const type = placeTypes[Math.floor(Math.random() * placeTypes.length)];
    
    samplePlaces.push({
      name: `Sample ${type.charAt(0).toUpperCase() + type.slice(1)} ${i}`,
      type: type,
      categories: [type],
      coordinates: {
        latitude: city.lat + (Math.random() - 0.5) * 0.1,
        longitude: city.lng + (Math.random() - 0.5) * 0.1,
        accuracy: 'approximate'
      },
      address: {
        formatted: `${Math.floor(Math.random() * 1000)} Sample Street, ${city.name}`
      },
      description: `This is a sample ${type} located in beautiful ${city.name}. Perfect for visitors looking to experience the local culture and attractions.`,
      shortDescription: `A wonderful ${type} in ${city.name}`,
      mainImage: `https://picsum.photos/800/600?random=${i}`,
      images: [
        {
          url: `https://picsum.photos/800/600?random=${i}1`,
          caption: `Main view of sample ${type}`
        },
        {
          url: `https://picsum.photos/800/600?random=${i}2`,
          caption: `Interior/Exterior view`
        }
      ],
      openingHours: generateSampleOpeningHours(),
      pricing: {
        level: ['free', 'cheap', 'moderate', 'expensive'][Math.floor(Math.random() * 4)],
        currency: 'USD'
      },
      duration: {
        suggested: '1-2 hours',
        min: 30,
        max: 120
      },
      tags: ['sample', type, city.name.toLowerCase()],
      status: 'active',
      source: 'curated'
    });
  }
  
  return samplePlaces;
}

function generateSampleOpeningHours() {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  return days.map(day => ({
    day,
    open: '09:00',
    close: '18:00',
    type: 'standard'
  }));
}