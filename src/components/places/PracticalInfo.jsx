// src/components/places/PracticalInfo.jsx
import { MapPin, Clock, CreditCard, Phone, Globe, Calendar, Accessibility } from 'lucide-react';
import { Badge } from '../ui/badge';

export default function PracticalInfo({ place }) {
  const sections = [];

  // Opening Hours
  if (place.openingHours?.length > 0) {
    sections.push({
      icon: Clock,
      title: 'Opening Hours',
      content: (
        <div className="space-y-2">
          {place.openingHours.map((hours, index) => (
            <div key={index} className="flex justify-between">
              <span className="capitalize font-medium">{hours.day}:</span>
              <span className={hours.type === 'closed' ? 'text-red-500' : ''}>
                {hours.type === 'closed' ? 'Closed' : `${hours.open} - ${hours.close}`}
              </span>
            </div>
          ))}
        </div>
      )
    });
  }

  // Pricing
  if (place.pricing) {
    sections.push({
      icon: CreditCard,
      title: 'Pricing',
      content: (
        <div className="space-y-2">
          <Badge variant="outline" className="text-base">
            {place.pricing.level.replace('_', ' ')}
          </Badge>
          {place.pricing.description && (
            <p className="text-sm text-muted-foreground">{place.pricing.description}</p>
          )}
        </div>
      )
    });
  }

  // Contact Info
  if (place.contact) {
    const contactItems = [];
    if (place.contact.phone?.local) {
      contactItems.push({
        icon: Phone,
        text: place.contact.phone.local,
        href: `tel:${place.contact.phone.local}`
      });
    }
    if (place.contact.website) {
      contactItems.push({
        icon: Globe,
        text: 'Visit Website',
        href: place.contact.website,
        external: true
      });
    }

    if (contactItems.length > 0) {
      sections.push({
        icon: Phone,
        title: 'Contact & Links',
        content: (
          <div className="space-y-2">
            {contactItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <item.icon size={16} className="text-muted-foreground" />
                {item.href ? (
                  <a 
                    href={item.href} 
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-primary hover:underline"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
              </div>
            ))}
          </div>
        )
      });
    }
  }

  // Amenities
  if (place.amenities?.length > 0) {
    sections.push({
      icon: Accessibility,
      title: 'Amenities',
      content: (
        <div className="flex flex-wrap gap-2">
          {place.amenities.slice(0, 8).map((amenity, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {amenity.name}
            </Badge>
          ))}
          {place.amenities.length > 8 && (
            <Badge variant="outline" className="text-xs">
              +{place.amenities.length - 8} more
            </Badge>
          )}
        </div>
      )
    });
  }

  if (sections.length === 0) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-foreground mb-6">Practical Information</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div key={index} className="bg-muted/30 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{section.title}</h3>
              </div>
              {section.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}