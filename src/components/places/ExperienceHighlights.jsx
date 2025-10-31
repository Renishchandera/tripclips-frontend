// src/components/places/ExperienceHighlights.jsx
import { InfoIcon, Star, History, Lightbulb,  } from 'lucide-react';

export default function ExperienceHighlights({ significance, description, history, facts }) {
  const sections = [];

  if (description) {
    sections.push({
      icon: InfoIcon,
      title: 'About This Place',
      content: description,
      color: 'text-blue-600'
    });
  }
   if(significance)
  {
     sections.push({
      icon: Star,
      title: 'Significance',
      content: significance,
      color: 'text-purple-600'
    });
  }
  if (history) {
    sections.push({
      icon: History,
      title: 'History',
      content: history,
      color: 'text-amber-600'
    });
  }

  if (facts?.length > 0) {
    sections.push({
      icon: Lightbulb,
      title: 'Did You Know?',
      content: (
        <ul className="space-y-2">
          {facts.map((fact, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      ),
      color: 'text-green-600'
    });
  }

  if (sections.length === 0) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-foreground mb-8">Experience Highlights</h2>
      <div className="space-y-8">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div key={index} className="bg-background border border-border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Icon className={`h-6 w-6 ${section.color}`} />
                <h3 className="font-semibold text-xl">{section.title}</h3>
              </div>
              {typeof section.content === 'string' ? (
                <div className="prose prose-lg max-w-none text-foreground leading-relaxed">
                  {section.content.split('\n').map((paragraph, i) => (
                    <p key={i} className="mb-4 last:mb-0">{paragraph}</p>
                  ))}
                </div>
              ) : (
                section.content
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}