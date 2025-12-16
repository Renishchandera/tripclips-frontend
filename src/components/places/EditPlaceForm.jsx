import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Clock,
  DollarSign,
  Image as ImageIcon,
  Plus,
  Trash2,
  Phone,
  Globe,
  Users,
  Accessibility,
  Calendar,
  Star,
  Tag,
  Save,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';

const PLACE_TYPES = [
  'attraction', 'landmark', 'museum', 'park', 'beach', 'temple', 'church',
  'mosque', 'shopping', 'restaurant', 'cafe', 'bar', 'hotel', 'hostel',
  'viewpoint', 'hiking_trail', 'adventure', 'cultural', 'historical',
  'entertainment', 'sports', 'natural', 'educational', 'spiritual'
];

const PRICING_LEVELS = [
  'free', 'very_cheap', 'cheap', 'moderate', 'expensive', 'very_expensive', 'luxury'
];

const DAYS_OF_WEEK = [
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
];

const AMENITY_CATEGORIES = {
  accessibility: [
    { name: 'ramp', display: 'Ramp Access' },
    { name: 'elevator', display: 'Elevator' },
    { name: 'accessible_restroom', display: 'Accessible Restroom' },
    { name: 'braille_signage', display: 'Braille Signage' },
    { name: 'audio_guide', display: 'Audio Guide' }
  ],
  parking: [
    { name: 'free_parking', display: 'Free Parking' },
    { name: 'paid_parking', display: 'Paid Parking' },
    { name: 'valet_parking', display: 'Valet Parking' },
    { name: 'disabled_parking', display: 'Disabled Parking' }
  ],
  transportation: [
    { name: 'public_transport_nearby', display: 'Public Transport Nearby' },
    { name: 'bike_parking', display: 'Bike Parking' },
    { name: 'taxi_stand', display: 'Taxi Stand' },
    { name: 'car_rental', display: 'Car Rental' }
  ],
  services: [
    { name: 'wifi', display: 'WiFi' },
    { name: 'guided_tours', display: 'Guided Tours' },
    { name: 'audio_guide', display: 'Audio Guide' },
    { name: 'lockers', display: 'Lockers' },
    { name: 'first_aid', display: 'First Aid' }
  ],
  facilities: [
    { name: 'restrooms', display: 'Restrooms' },
    { name: 'changing_rooms', display: 'Changing Rooms' },
    { name: 'prayer_rooms', display: 'Prayer Rooms' },
    { name: 'baby_care_rooms', display: 'Baby Care Rooms' }
  ],
  dining: [
    { name: 'restaurant', display: 'Restaurant' },
    { name: 'cafe', display: 'Cafe' },
    { name: 'food_court', display: 'Food Court' },
    { name: 'picnic_area', display: 'Picnic Area' },
    { name: 'vending_machines', display: 'Vending Machines' }
  ],
  payment: [
    { name: 'credit_cards', display: 'Credit Cards' },
    { name: 'mobile_payments', display: 'Mobile Payments' },
    { name: 'cash_only', display: 'Cash Only' },
    { name: 'contactless', display: 'Contactless Payments' }
  ],
  sustainability: [
    { name: 'solar_powered', display: 'Solar Powered' },
    { name: 'water_stations', display: 'Water Stations' },
    { name: 'recycling_bins', display: 'Recycling Bins' },
    { name: 'eco_friendly', display: 'Eco Friendly' }
  ]
};

export default function EditPlaceForm({ placeData, onSubmit, onCancel, loading = false }) {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    categories: [],
    shortDescription: '',
    description: '',
    history: '',
    significance: '',
    address: '',
    latitude: '',
    longitude: '',
    timezone: '',
    area: '',
    elevation: '',
    mainImage: '',
    pricing: {
      level: '',
      currency: 'USD',
      approximateCost: {
        adult: '',
        child: '',
        senior: '',
        student: '',
        family: ''
      }
    },
    duration: {
      suggested: '',
      min: '',
      max: ''
    },
    capacity: '',
    contact: {
      phone: {
        international: '',
        local: ''
      },
      email: '',
      website: '',
      socialMedia: {
        facebook: '',
        instagram: '',
        twitter: ''
      }
    },
    amenities: [],
    accessibility: {
      wheelchair: false,
      visuallyImpaired: false,
      hearingImpaired: false,
      details: ''
    },
    bestTimesToVisit: [],
    reservationRequired: false,
    seasonality: 'year_round',
    tags: [],
    featured: false,
    verified: false
  });

  const [images, setImages] = useState([{ url: '', caption: '', credit: '' }]);
  const [openingHours, setOpeningHours] = useState(
    DAYS_OF_WEEK.map(day => ({
      day,
      open: '09:00',
      close: '18:00',
      type: 'standard',
      description: ''
    }))
  );
  const [facts, setFacts] = useState([]);
  const [currentFact, setCurrentFact] = useState('');
  const [errors, setErrors] = useState({});
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [isModified, setIsModified] = useState(false);

  // Initialize form with place data
  useEffect(() => {
    if (placeData) {
      const formattedData = {
        ...placeData,
        address: placeData.address?.formatted || placeData.address || '',
        latitude: placeData.coordinates?.latitude || '',
        longitude: placeData.coordinates?.longitude || '',
        mainImage: placeData.mainImage || '',
        categories: placeData.categories || [],
        tags: placeData.tags || [],
        amenities: placeData.amenities || [],
        images: placeData.images || [],
        openingHours: placeData.openingHours || [],
        facts: placeData.facts || [],
        pricing: {
          level: placeData.pricing?.level || '',
          currency: placeData.pricing?.currency || 'USD',
          approximateCost: {
            adult: placeData.pricing?.approximateCost?.adult || '',
            child: placeData.pricing?.approximateCost?.child || '',
            senior: placeData.pricing?.approximateCost?.senior || '',
            student: placeData.pricing?.approximateCost?.student || '',
            family: placeData.pricing?.approximateCost?.family || ''
          }
        },
        duration: {
          suggested: placeData.duration?.suggested || '',
          min: placeData.duration?.min || '',
          max: placeData.duration?.max || ''
        },
        contact: {
          phone: {
            international: placeData.contact?.phone?.international || '',
            local: placeData.contact?.phone?.local || ''
          },
          email: placeData.contact?.email || '',
          website: placeData.contact?.website || '',
          socialMedia: {
            facebook: placeData.contact?.socialMedia?.facebook || '',
            instagram: placeData.contact?.socialMedia?.instagram || '',
            twitter: placeData.contact?.socialMedia?.twitter || ''
          }
        },
        accessibility: {
          wheelchair: placeData.accessibility?.wheelchair || false,
          visuallyImpaired: placeData.accessibility?.visuallyImpaired || false,
          hearingImpaired: placeData.accessibility?.hearingImpaired || false,
          details: placeData.accessibility?.details || ''
        }
      };

      setFormData(formattedData);
      
      // Set images
      if (placeData.images && placeData.images.length > 0) {
        setImages(placeData.images.map(img => ({
          url: img.url || '',
          caption: img.caption || '',
          credit: img.credit || ''
        })));
      }

      // Set opening hours
      if (placeData.openingHours && placeData.openingHours.length > 0) {
        const hoursMap = {};
        placeData.openingHours.forEach(hours => {
          hoursMap[hours.day] = hours;
        });

        const newOpeningHours = DAYS_OF_WEEK.map(day => {
          if (hoursMap[day]) {
            return hoursMap[day];
          }
          return {
            day,
            open: '',
            close: '',
            type: 'standard',
            description: ''
          };
        });
        setOpeningHours(newOpeningHours);
      }

      // Set facts
      if (placeData.facts && placeData.facts.length > 0) {
        setFacts(placeData.facts.filter(fact => fact.trim() !== ''));
      }

      // Set selected amenities
      if (placeData.amenities && placeData.amenities.length > 0) {
        const amenityNames = placeData.amenities
          .filter(amenity => amenity.available)
          .map(amenity => amenity.name);
        setSelectedAmenities(amenityNames);
      }
    }
  }, [placeData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setIsModified(true);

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
    setIsModified(true);
  };

  const handleDeepNestedInputChange = (parent, child, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [child]: {
          ...prev[parent][child],
          [field]: value
        }
      }
    }));
    setIsModified(true);
  };

  const addImage = () => {
    setImages([...images, { url: '', caption: '', credit: '' }]);
    setIsModified(true);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setIsModified(true);
  };

  const updateImage = (index, field, value) => {
    const newImages = [...images];
    newImages[index][field] = value;
    setImages(newImages);
    setIsModified(true);
  };

  const updateOpeningHours = (index, field, value) => {
    const newOpeningHours = [...openingHours];
    newOpeningHours[index][field] = value;
    setOpeningHours(newOpeningHours);
    setIsModified(true);
  };

  const addFact = () => {
    if (currentFact.trim()) {
      setFacts([...facts, currentFact.trim()]);
      setCurrentFact('');
      setIsModified(true);
    }
  };

  const removeFact = (index) => {
    setFacts(facts.filter((_, i) => i !== index));
    setIsModified(true);
  };

  const toggleAmenity = (amenityName) => {
    setSelectedAmenities(prev => {
      const newAmenities = prev.includes(amenityName)
        ? prev.filter(a => a !== amenityName)
        : [...prev, amenityName];
      setIsModified(true);
      return newAmenities;
    });
  };

  const addTag = (tag) => {
    if (tag.trim() && !formData.tags.includes(tag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag.trim()]
      }));
      setIsModified(true);
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
    setIsModified(true);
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
      openingHours: openingHours.filter(oh => oh.open && oh.close),
      facts: facts.filter(fact => fact.trim() !== ''),
      coordinates: {
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
        accuracy: 'approximate'
      },
      address: {
        formatted: formData.address
      },
      categories: formData.categories.length > 0 ? formData.categories : [formData.type],
      amenities: selectedAmenities.map(amenityName => {
        const category = Object.entries(AMENITY_CATEGORIES).find(([cat, amenities]) =>
          amenities.some(a => a.name === amenityName)
        )?.[0] || 'services';
        return {
          category: category,
          name: amenityName,
          available: true
        };
      })
    };

    onSubmit(submitData);
  };

  if (loading && !placeData) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-1/3" />
        <div className="space-y-4">
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!placeData && !loading) {
    return (
      <Alert variant="destructive">
        <AlertDescription>
          No place data found to edit.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {isModified && (
        <Alert>
          <AlertDescription className="text-yellow-600">
            You have unsaved changes. Don't forget to save your edits.
          </AlertDescription>
        </Alert>
      )}

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Basic Information
          </CardTitle>
          <CardDescription>
            Edit essential details about the place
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="history">Historical Background</Label>
              <Textarea
                id="history"
                value={formData.history}
                onChange={(e) => handleInputChange('history', e.target.value)}
                placeholder="Historical significance and background..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="significance">Cultural Significance</Label>
              <Textarea
                id="significance"
                value={formData.significance}
                onChange={(e) => handleInputChange('significance', e.target.value)}
                placeholder="Cultural or local significance..."
                rows={3}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Information */}
      <Card>
        <CardHeader>
          <CardTitle>Location Details</CardTitle>
          <CardDescription>
            Edit location information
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Input
                id="timezone"
                value={formData.timezone}
                onChange={(e) => handleInputChange('timezone', e.target.value)}
                placeholder="Europe/Paris"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="area">Area/Region</Label>
              <Input
                id="area"
                value={formData.area}
                onChange={(e) => handleInputChange('area', e.target.value)}
                placeholder="Champ de Mars"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="elevation">Elevation (meters)</Label>
              <Input
                id="elevation"
                type="number"
                value={formData.elevation}
                onChange={(e) => handleInputChange('elevation', e.target.value)}
                placeholder="324"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phoneInternational">International Phone</Label>
              <Input
                id="phoneInternational"
                value={formData.contact.phone.international}
                onChange={(e) => handleDeepNestedInputChange('contact', 'phone', 'international', e.target.value)}
                placeholder="+33 1 44 11 23 23"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneLocal">Local Phone</Label>
              <Input
                id="phoneLocal"
                value={formData.contact.phone.local}
                onChange={(e) => handleDeepNestedInputChange('contact', 'phone', 'local', e.target.value)}
                placeholder="01 44 11 23 23"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.contact.email}
                onChange={(e) => handleNestedInputChange('contact', 'email', e.target.value)}
                placeholder="contact@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={formData.contact.website}
                onChange={(e) => handleNestedInputChange('contact', 'website', e.target.value)}
                placeholder="https://www.example.com"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Social Media</Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Facebook URL"
                value={formData.contact.socialMedia.facebook}
                onChange={(e) => handleDeepNestedInputChange('contact', 'socialMedia', 'facebook', e.target.value)}
              />
              <Input
                placeholder="Instagram URL"
                value={formData.contact.socialMedia.instagram}
                onChange={(e) => handleDeepNestedInputChange('contact', 'socialMedia', 'instagram', e.target.value)}
              />
              <Input
                placeholder="Twitter URL"
                value={formData.contact.socialMedia.twitter}
                onChange={(e) => handleDeepNestedInputChange('contact', 'socialMedia', 'twitter', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Opening Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Opening Hours
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {openingHours.map((hours, index) => (
            <div key={hours.day} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <Label className="capitalize font-medium">{hours.day}</Label>
              <Input
                type="time"
                value={hours.open || ''}
                onChange={(e) => updateOpeningHours(index, 'open', e.target.value)}
              />
              <Input
                type="time"
                value={hours.close || ''}
                onChange={(e) => updateOpeningHours(index, 'close', e.target.value)}
              />
              <Select
                value={hours.type || 'standard'}
                onValueChange={(value) => updateOpeningHours(index, 'type', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="special">Special</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ))}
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
            Edit photos of the place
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
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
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
                  <Input
                    placeholder="Credit (optional)"
                    value={image.credit}
                    onChange={(e) => updateImage(index, 'credit', e.target.value)}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeImage(index)}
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
        <CardContent className="space-y-6">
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

          <div className="space-y-3">
            <Label>Approximate Costs</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {['adult', 'child', 'senior', 'student', 'family'].map((type) => (
                <div key={type} className="space-y-2">
                  <Label htmlFor={`${type}Cost`}>{type.charAt(0).toUpperCase() + type.slice(1)}</Label>
                  <Input
                    id={`${type}Cost`}
                    type="number"
                    value={formData.pricing.approximateCost[type]}
                    onChange={(e) => handleDeepNestedInputChange('pricing', 'approximateCost', type, e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
              <Label htmlFor="minDuration">Min (minutes)</Label>
              <Input
                id="minDuration"
                type="number"
                value={formData.duration.min}
                onChange={(e) => handleNestedInputChange('duration', 'min', e.target.value)}
                placeholder="30"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxDuration">Max (minutes)</Label>
              <Input
                id="maxDuration"
                type="number"
                value={formData.duration.max}
                onChange={(e) => handleNestedInputChange('duration', 'max', e.target.value)}
                placeholder="120"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="capacity">Capacity</Label>
              <Input
                id="capacity"
                type="number"
                value={formData.capacity}
                onChange={(e) => handleInputChange('capacity', e.target.value)}
                placeholder="1000"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Amenities & Accessibility */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Accessibility className="h-5 w-5" />
            Amenities & Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label>Amenities</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(AMENITY_CATEGORIES).map(([category, amenities]) => (
                <div key={category} className="space-y-2">
                  <h4 className="font-medium capitalize">{category}</h4>
                  <div className="space-y-1">
                    {amenities.map(amenity => (
                      <div key={amenity.name} className="flex items-center space-x-2">
                        <Switch
                          checked={selectedAmenities.includes(amenity.name)}
                          onCheckedChange={() => toggleAmenity(amenity.name)}
                        />
                        <Label className="text-sm">
                          {amenity.display}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <Label>Accessibility Features</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.accessibility.wheelchair}
                  onCheckedChange={(checked) => handleDeepNestedInputChange('accessibility', '', 'wheelchair', checked)}
                />
                <Label>Wheelchair Accessible</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.accessibility.visuallyImpaired}
                  onCheckedChange={(checked) => handleDeepNestedInputChange('accessibility', '', 'visuallyImpaired', checked)}
                />
                <Label>Visually Impaired Access</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.accessibility.hearingImpaired}
                  onCheckedChange={(checked) => handleDeepNestedInputChange('accessibility', '', 'hearingImpaired', checked)}
                />
                <Label>Hearing Impaired Access</Label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="accessibilityDetails">Accessibility Details</Label>
              <Textarea
                id="accessibilityDetails"
                value={formData.accessibility.details}
                onChange={(e) => handleDeepNestedInputChange('accessibility', '', 'details', e.target.value)}
                placeholder="Detailed accessibility information..."
                rows={3}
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
        <CardContent className="space-y-6">
          {/* Facts */}
          <div className="space-y-3">
            <Label>Interesting Facts</Label>
            <div className="space-y-2">
              {facts.map((fact, index) => (
                fact && (
                  <div key={index} className="flex items-center gap-2">
                    <Badge variant="secondary" className="flex-1 text-left font-normal">
                      {fact}
                    </Badge>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFact(index)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={currentFact}
                onChange={(e) => setCurrentFact(e.target.value)}
                placeholder="Add an interesting fact..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addFact())}
              />
              <Button type="button" onClick={addFact}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-3">
            <Label>Tags</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {formData.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add a tag..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(e.target.value), e.target.value = '')}
              />
              <Button type="button" onClick={(e) => {
                const input = e.target.previousSibling;
                addTag(input.value);
                input.value = '';
              }}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="reservationRequired"
                checked={formData.reservationRequired}
                onCheckedChange={(checked) => handleInputChange('reservationRequired', checked)}
              />
              <Label htmlFor="reservationRequired">Reservation Required</Label>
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
          </div>

          <div className="space-y-2">
            <Label htmlFor="seasonality">Seasonality</Label>
            <Select
              value={formData.seasonality}
              onValueChange={(value) => handleInputChange('seasonality', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select seasonality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="year_round">Year Round</SelectItem>
                <SelectItem value="seasonal">Seasonal</SelectItem>
                <SelectItem value="weather_dependent">Weather Dependent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Submit Buttons */}
      <div className="flex justify-between gap-4 sticky bottom-0 bg-background p-4 border-t -mx-6 -mb-6">
        <div>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
        <div className="flex gap-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              // Reset to original data
              window.location.reload();
            }}
          >
            Reset Changes
          </Button>
          <Button 
            type="submit" 
            className="min-w-32"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="animate-spin mr-2">⟳</span>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}