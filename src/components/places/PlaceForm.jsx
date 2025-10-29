// src/components/places/PlaceForm.jsx
import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Image as ImageIcon,
  Plus,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';

const PLACE_TYPES = [
  'attraction', 'landmark', 'museum', 'park', 'beach', 'temple', 'church',
  'mosque', 'shopping', 'restaurant', 'cafe', 'bar', 'hotel', 'hostel',
  'viewpoint', 'hiking_trail', 'adventure', 'cultural', 'historical',
  'entertainment', 'sports', 'natural', 'educational', 'spiritual'
];

const PRICING_LEVELS = [
  'free', 'very_cheap', 'cheap', 'moderate', 'expensive', 'very_expensive', 'luxury'
];

export default function PlaceForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    shortDescription: '',
    description: '',
    address: '',
    latitude: '',
    longitude: '',
    mainImage: '',
    pricing: {
      level: '',
      currency: 'USD'
    },
    duration: {
      suggested: '',
      min: '',
      max: ''
    },
    tags: '',
    featured: false,
    verified: false
  });

  const [images, setImages] = useState([{ url: '', caption: '' }]);
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleNestedInputChange = (parent, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value
      }
    }));
  };

  const addImage = () => {
    setImages([...images, { url: '', caption: '' }]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const updateImage = (index, field, value) => {
    const newImages = [...images];
    newImages[index][field] = value;
    setImages(newImages);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Place name is required';
    }
    if (!formData.type) {
      newErrors.type = 'Place type is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!formData.latitude) {
      newErrors.latitude = 'Latitude is required';
    } else if (parseFloat(formData.latitude) < -90 || parseFloat(formData.latitude) > 90) {
      newErrors.latitude = 'Latitude must be between -90 and 90';
    }
    if (!formData.longitude) {
      newErrors.longitude = 'Longitude is required';
    } else if (parseFloat(formData.longitude) < -180 || parseFloat(formData.longitude) > 180) {
      newErrors.longitude = 'Longitude must be between -180 and 180';
    }
    if (!formData.mainImage.trim()) {
      newErrors.mainImage = 'Main image is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const submitData = {
      ...formData,
      images: images.filter(img => img.url.trim() !== ''),
      openingHours: generateDefaultOpeningHours(),
      coordinates: {
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
        accuracy: 'approximate'
      },
      address: {
        formatted: formData.address
      },
      categories: formData.type ? [formData.type] : [],
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
      status: 'active',
      source: 'user_generated'
    };

    onSubmit(submitData);
  };

  const generateDefaultOpeningHours = () => {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    return days.map(day => ({
      day,
      open: '09:00',
      close: '18:00',
      type: 'standard'
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Basic Information
          </CardTitle>
          <CardDescription>
            Essential details about the place
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Place Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Eiffel Tower"
              />
              {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Place Type *</Label>
              <Select 
                value={formData.type} 
                onValueChange={(value) => handleInputChange('type', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {PLACE_TYPES.map(type => (
                    <SelectItem key={type} value={type}>
                      {type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.type && <p className="text-sm text-red-600">{errors.type}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="shortDescription">Short Description</Label>
            <Textarea
              id="shortDescription"
              value={formData.shortDescription}
              onChange={(e) => handleInputChange('shortDescription', e.target.value)}
              placeholder="Brief description (max 500 characters)"
              maxLength={500}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Full Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Detailed description of the place..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {/* Location Information */}
      <Card>
        <CardHeader>
          <CardTitle>Location Details</CardTitle>
          <CardDescription>
            Where is this place located?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Full Address *</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              placeholder="Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France"
            />
            {errors.address && <p className="text-sm text-red-600">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude *</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                value={formData.latitude}
                onChange={(e) => handleInputChange('latitude', e.target.value)}
                placeholder="48.8584"
              />
              {errors.latitude && <p className="text-sm text-red-600">{errors.latitude}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude *</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                value={formData.longitude}
                onChange={(e) => handleInputChange('longitude', e.target.value)}
                placeholder="2.2945"
              />
              {errors.longitude && <p className="text-sm text-red-600">{errors.longitude}</p>}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5" />
            Images
          </CardTitle>
          <CardDescription>
            Add photos of the place
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="mainImage">Main Image URL *</Label>
            <Input
              id="mainImage"
              value={formData.mainImage}
              onChange={(e) => handleInputChange('mainImage', e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
            {errors.mainImage && <p className="text-sm text-red-600">{errors.mainImage}</p>}
          </div>

          <div className="space-y-3">
            <Label>Additional Images</Label>
            {images.map((image, index) => (
              <div key={index} className="flex gap-2 items-start">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                  <Input
                    placeholder="Image URL"
                    value={image.url}
                    onChange={(e) => updateImage(index, 'url', e.target.value)}
                  />
                  <Input
                    placeholder="Caption (optional)"
                    value={image.caption}
                    onChange={(e) => updateImage(index, 'caption', e.target.value)}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeImage(index)}
                  disabled={images.length === 1}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addImage} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Image
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pricing & Duration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Pricing & Duration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pricingLevel">Pricing Level</Label>
              <Select 
                value={formData.pricing.level} 
                onValueChange={(value) => handleNestedInputChange('pricing', 'level', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select price level" />
                </SelectTrigger>
                <SelectContent>
                  {PRICING_LEVELS.map(level => (
                    <SelectItem key={level} value={level}>
                      {level.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Input
                id="currency"
                value={formData.pricing.currency}
                onChange={(e) => handleNestedInputChange('pricing', 'currency', e.target.value)}
                placeholder="USD"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="suggestedDuration">Suggested Duration</Label>
              <Input
                id="suggestedDuration"
                value={formData.duration.suggested}
                onChange={(e) => handleNestedInputChange('duration', 'suggested', e.target.value)}
                placeholder="1-2 hours"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minDuration">Min Duration (minutes)</Label>
              <Input
                id="minDuration"
                type="number"
                value={formData.duration.min}
                onChange={(e) => handleNestedInputChange('duration', 'min', e.target.value)}
                placeholder="30"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxDuration">Max Duration (minutes)</Label>
              <Input
                id="maxDuration"
                type="number"
                value={formData.duration.max}
                onChange={(e) => handleNestedInputChange('duration', 'max', e.target.value)}
                placeholder="120"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>
            <Input
              id="tags"
              value={formData.tags}
              onChange={(e) => handleInputChange('tags', e.target.value)}
              placeholder="landmark,paris,architecture (comma separated)"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch 
              id="featured" 
              checked={formData.featured}
              onCheckedChange={(checked) => handleInputChange('featured', checked)}
            />
            <Label htmlFor="featured">Featured Place</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Switch 
              id="verified" 
              checked={formData.verified}
              onCheckedChange={(checked) => handleInputChange('verified', checked)}
            />
            <Label htmlFor="verified">Verified Information</Label>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end gap-4">
        <Button 
          type="button" 
          variant="outline"
          onClick={() => {
            setFormData({
              name: '',
              type: '',
              shortDescription: '',
              description: '',
              address: '',
              latitude: '',
              longitude: '',
              mainImage: '',
              pricing: { level: '', currency: 'USD' },
              duration: { suggested: '', min: '', max: '' },
              tags: '',
              featured: false,
              verified: false
            });
            setImages([{ url: '', caption: '' }]);
            setErrors({});
          }}
        >
          Clear Form
        </Button>
        <Button type="submit" className="min-w-32">
          Create Place
        </Button>
      </div>
    </form>
  );
}