// src/components/places/PracticalInfo.jsx
import { 
  MapPin, 
  Clock, 
  CreditCard, 
  Phone, 
  Globe, 
  Calendar, 
  Accessibility, 
  Users,
  Star,
  AlertCircle,
  Info,
  Car,
  Wifi,
  Utensils,
  ShoppingBag,
  Heart,
  Mail
} from 'lucide-react';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

export default function PracticalInfo({ place }) {
  const formatTime = (time) => {
    if (!time) return 'N/A';
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getPricingDisplay = (pricing) => {
    if (!pricing?.level) return null;
    
    const levelMap = {
      'free': { label: 'Free', color: 'bg-green-100 text-green-800 border-green-200' },
      'very_cheap': { label: 'Very Cheap', color: 'bg-blue-100 text-blue-800 border-blue-200' },
      'cheap': { label: 'Cheap', color: 'bg-teal-100 text-teal-800 border-teal-200' },
      'moderate': { label: 'Moderate', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
      'expensive': { label: 'Expensive', color: 'bg-orange-100 text-orange-800 border-orange-200' },
      'very_expensive': { label: 'Very Expensive', color: 'bg-red-100 text-red-800 border-red-200' },
      'luxury': { label: 'Luxury', color: 'bg-purple-100 text-purple-800 border-purple-200' }
    };

    const levelInfo = levelMap[pricing.level] || { label: pricing.level, color: 'bg-gray-100 text-gray-800 border-gray-200' };
    
    return { ...levelInfo, currency: pricing.currency || 'USD' };
  };

  const getAmenityIcon = (amenityName) => {
    const iconMap = {
      // Accessibility
      'ramp': Accessibility,
      'elevator': Accessibility,
      'accessible_restroom': Accessibility,
      'braille_signage': Accessibility,
      'audio_guide': Accessibility,
      
      // Parking
      'free_parking': Car,
      'paid_parking': Car,
      'valet_parking': Car,
      'disabled_parking': Car,
      
      // Services
      'wifi': Wifi,
      'guided_tours': Users,
      'lockers': ShoppingBag,
      'first_aid': Heart,
      
      // Facilities
      'restrooms': Info,
      'changing_rooms': Info,
      'prayer_rooms': Info,
      'baby_care_rooms': Info,
      
      // Dining
      'restaurant': Utensils,
      'cafe': Utensils,
      'food_court': Utensils,
      'picnic_area': Utensils,
      'vending_machines': Utensils,
      
      // Payment
      'credit_cards': CreditCard,
      'mobile_payments': CreditCard,
      'cash_only': CreditCard,
      'contactless': CreditCard,
    };

    return iconMap[amenityName] || Info;
  };

  const groupAmenitiesByCategory = (amenities) => {
    const categories = {
      accessibility: { items: [], icon: Accessibility, label: 'Accessibility' },
      parking: { items: [], icon: Car, label: 'Parking' },
      transportation: { items: [], icon: Car, label: 'Transportation' },
      services: { items: [], icon: Users, label: 'Services' },
      facilities: { items: [], icon: Info, label: 'Facilities' },
      dining: { items: [], icon: Utensils, label: 'Dining' },
      payment: { items: [], icon: CreditCard, label: 'Payment' },
      sustainability: { items: [], icon: Heart, label: 'Sustainability' }
    };

    amenities?.forEach(amenity => {
      if (categories[amenity.category]) {
        categories[amenity.category].items.push(amenity);
      }
    });

    return Object.entries(categories)
      .filter(([_, category]) => category.items.length > 0)
      .map(([key, category]) => category);
  };

  const renderOpeningHours = () => {
    if (!place.openingHours?.length) return null;

    const today = new Date().toLocaleString('en-us', { weekday: 'long' }).toLowerCase();
    
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Clock className="h-5 w-5 text-blue-600" />
            Opening Hours
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {place.openingHours.map((hours, index) => {
            const isToday = hours.day === today;
            return (
              <div key={index} className={`flex justify-between items-center p-2 rounded-lg ${
                isToday ? 'bg-blue-50 border border-blue-200' : ''
              }`}>
                <div className="flex items-center gap-2">
                  <span className={`font-medium capitalize min-w-24 ${isToday ? 'text-blue-700' : ''}`}>
                    {hours.day}
                    {isToday && <span className="text-blue-600 text-xs ml-1">• Today</span>}
                  </span>
                </div>
                <div className="text-right">
                  {hours.type === 'closed' ? (
                    <span className="text-red-500 font-medium">Closed</span>
                  ) : (
                    <span className={isToday ? 'text-blue-700 font-medium' : ''}>
                      {formatTime(hours.open)} - {formatTime(hours.close)}
                    </span>
                  )}
                  {hours.type === 'special' && (
                    <span className="text-amber-600 text-xs block">Special hours</span>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    );
  };

  const renderPricing = () => {
    const pricingInfo = getPricingDisplay(place.pricing);
    if (!pricingInfo) return null;

    const hasDetailedPricing = place.pricing?.approximateCost && 
      Object.values(place.pricing.approximateCost).some(val => val > 0);

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <CreditCard className="h-5 w-5 text-green-600" />
            Pricing Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium">Price Level:</span>
            <Badge variant="outline" className={`text-sm font-semibold ${pricingInfo.color}`}>
              {pricingInfo.label}
            </Badge>
          </div>

          {hasDetailedPricing && (
            <div className="space-y-2">
              <Separator />
              <h4 className="font-medium text-sm text-muted-foreground">Approximate Costs:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {place.pricing.approximateCost.adult > 0 && (
                  <div className="flex justify-between">
                    <span>Adult:</span>
                    <span className="font-medium">
                      {pricingInfo.currency} {place.pricing.approximateCost.adult}
                    </span>
                  </div>
                )}
                {place.pricing.approximateCost.child > 0 && (
                  <div className="flex justify-between">
                    <span>Child:</span>
                    <span className="font-medium">
                      {pricingInfo.currency} {place.pricing.approximateCost.child}
                    </span>
                  </div>
                )}
                {place.pricing.approximateCost.senior > 0 && (
                  <div className="flex justify-between">
                    <span>Senior:</span>
                    <span className="font-medium">
                      {pricingInfo.currency} {place.pricing.approximateCost.senior}
                    </span>
                  </div>
                )}
                {place.pricing.approximateCost.student > 0 && (
                  <div className="flex justify-between">
                    <span>Student:</span>
                    <span className="font-medium">
                      {pricingInfo.currency} {place.pricing.approximateCost.student}
                    </span>
                  </div>
                )}
                {place.pricing.approximateCost.family > 0 && (
                  <div className="flex justify-between">
                    <span>Family:</span>
                    <span className="font-medium">
                      {pricingInfo.currency} {place.pricing.approximateCost.family}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {place.pricing.description && (
            <>
              <Separator />
              <p className="text-sm text-muted-foreground">{place.pricing.description}</p>
            </>
          )}
        </CardContent>
      </Card>
    );
  };

  const renderDuration = () => {
    if (!place.duration) return null;

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Clock className="h-5 w-5 text-purple-600" />
            Visit Duration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {place.duration.suggested && (
              <div className="flex justify-between items-center">
                <span className="font-medium">Suggested:</span>
                <Badge variant="secondary" className="font-normal">
                  {place.duration.suggested}
                </Badge>
              </div>
            )}
            {(place.duration.min || place.duration.max) && (
              <div className="grid grid-cols-2 gap-4 text-sm">
                {place.duration.min && (
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="font-medium text-muted-foreground">Minimum</div>
                    <div className="font-semibold">{place.duration.min} min</div>
                  </div>
                )}
                {place.duration.max && (
                  <div className="text-center p-2 bg-gray-50 rounded-lg">
                    <div className="font-medium text-muted-foreground">Maximum</div>
                    <div className="font-semibold">{place.duration.max} min</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderContact = () => {
    if (!place.contact) return null;

    const contactItems = [];
    
    if (place.contact.phone?.local || place.contact.phone?.international) {
      contactItems.push({
        icon: Phone,
        label: 'Phone',
        value: place.contact.phone.local || place.contact.phone.international,
        href: `tel:${place.contact.phone.local || place.contact.phone.international}`,
        type: 'phone'
      });
    }

    if (place.contact.email) {
      contactItems.push({
        icon: Mail,
        label: 'Email',
        value: place.contact.email,
        href: `mailto:${place.contact.email}`,
        type: 'email'
      });
    }

    if (place.contact.website) {
      contactItems.push({
        icon: Globe,
        label: 'Website',
        value: 'Visit Website',
        href: place.contact.website,
        type: 'website',
        external: true
      });
    }

    // Social media
    if (place.contact.socialMedia) {
      Object.entries(place.contact.socialMedia).forEach(([platform, url]) => {
        if (url) {
          contactItems.push({
            icon: Globe,
            label: platform.charAt(0).toUpperCase() + platform.slice(1),
            value: `Visit ${platform}`,
            href: url,
            type: 'social',
            external: true
          });
        }
      });
    }

    if (contactItems.length === 0) return null;

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Phone className="h-5 w-5 text-orange-600" />
            Contact & Links
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {contactItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-sm">{item.label}</span>
              </div>
              {item.href ? (
                <a 
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="text-primary hover:underline text-sm font-medium"
                >
                  {item.value}
                </a>
              ) : (
                <span className="text-sm">{item.value}</span>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    );
  };

  const renderAmenities = () => {
    const amenityGroups = groupAmenitiesByCategory(place.amenities);
    if (amenityGroups.length === 0) return null;

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Accessibility className="h-5 w-5 text-indigo-600" />
            Amenities & Facilities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {amenityGroups.map((group, index) => (
              <div key={index}>
                <div className="flex items-center gap-2 mb-2">
                  <group.icon className="h-4 w-4 text-muted-foreground" />
                  <h4 className="font-medium text-sm text-muted-foreground">{group.label}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.slice(0, 6).map((amenity, amenityIndex) => {
                    const AmenityIcon = getAmenityIcon(amenity.name);
                    return (
                      <TooltipProvider key={amenityIndex}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Badge variant="secondary" className="flex items-center gap-1 text-xs py-1">
                              <AmenityIcon className="h-3 w-3" />
                              {amenity.name.replace(/_/g, ' ')}
                            </Badge>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="capitalize">{amenity.name.replace(/_/g, ' ')}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    );
                  })}
                  {group.items.length > 6 && (
                    <Badge variant="outline" className="text-xs">
                      +{group.items.length - 6} more
                    </Badge>
                  )}
                </div>
                {index < amenityGroups.length - 1 && <Separator className="mt-3" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderAccessibility = () => {
    if (!place.accessibility) return null;

    const accessibilityFeatures = [];
    if (place.accessibility.wheelchair) accessibilityFeatures.push('Wheelchair Accessible');
    if (place.accessibility.visuallyImpaired) accessibilityFeatures.push('Visual Impairment Support');
    if (place.accessibility.hearingImpaired) accessibilityFeatures.push('Hearing Impairment Support');

    if (accessibilityFeatures.length === 0 && !place.accessibility.details) return null;

    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Accessibility className="h-5 w-5 text-teal-600" />
            Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {accessibilityFeatures.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {accessibilityFeatures.map((feature, index) => (
                <Badge key={index} variant="outline" className="bg-teal-50 text-teal-700 border-teal-200">
                  {feature}
                </Badge>
              ))}
            </div>
          )}
          {place.accessibility.details && (
            <p className="text-sm text-muted-foreground">{place.accessibility.details}</p>
          )}
        </CardContent>
      </Card>
    );
  };

  const sections = [
    renderOpeningHours(),
    renderPricing(),
    renderDuration(),
    renderContact(),
    renderAmenities(),
    renderAccessibility()
  ].filter(Boolean);

  if (sections.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-foreground mb-6">Practical Information</h2>
        <Card>
          <CardContent className="py-8">
            <div className="text-center text-muted-foreground">
              <Info className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No practical information available yet.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-foreground mb-6">Practical Information</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="h-fit">
            {section}
          </div>
        ))}
      </div>
    </div>
  );
}