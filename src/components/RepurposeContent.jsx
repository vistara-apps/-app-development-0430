import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { AIResponse } from './AIResponse';
import { useAI } from '../hooks/useAI';
import { Recycle, ArrowRight, Sparkles, Copy, Calendar } from 'lucide-react';

export function RepurposeContent() {
  const [originalContent, setOriginalContent] = useState('');
  const [repurposingIdeas, setRepurposingIdeas] = useState([]);
  const { generateRepurposingIdeas, isLoading } = useAI();

  const handleGenerateIdeas = async () => {
    if (!originalContent.trim()) return;
    
    try {
      const ideas = await generateRepurposingIdeas(originalContent);
      setRepurposingIdeas(ideas);
    } catch (error) {
      console.error('Failed to generate repurposing ideas:', error);
    }
  };

  const platformColors = {
    'Instagram': 'bg-pink-500',
    'Instagram Stories': 'bg-pink-600',
    'LinkedIn': 'bg-blue-600',
    'TikTok': 'bg-gray-800',
    'YouTube': 'bg-red-600',
    'YouTube Shorts': 'bg-red-700',
    'X': 'bg-gray-700'
  };

  const formatTypes = {
    'Behind-the-scenes clips': 'BTS',
    'Professional article': 'Article',
    'Quick tips video': 'Tips',
    'Educational snippet': 'Education'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Content Repurposing</h1>
        <p className="text-text-secondary mt-1">Maximize your content's reach across multiple platforms</p>
      </div>

      {/* Input Section */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Sparkles size={20} className="text-accent" />
          Original Content
        </h3>
        
        <div className="space-y-4">
          <Input
            label="Content Description or URL"
            variant="textarea"
            value={originalContent}
            onChange={(e) => setOriginalContent(e.target.value)}
            placeholder="Describe your original content or paste a URL. For example: 'A LinkedIn article about 5 productivity tips for remote workers that got 500 likes and 50 comments.'"
            className="min-h-[120px]"
          />
          
          <Button 
            onClick={handleGenerateIdeas}
            disabled={isLoading || !originalContent.trim()}
          >
            <Recycle size={16} className="mr-2" />
            Generate Repurposing Ideas
          </Button>
        </div>
      </Card>

      {/* Loading State */}
      {isLoading && (
        <AIResponse isLoading={true} />
      )}

      {/* Repurposing Ideas */}
      {repurposingIdeas.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">Repurposing Opportunities</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {repurposingIdeas.map((idea, index) => (
              <Card key={index} variant="elevated" className="p-6">
                <div className="space-y-4">
                  {/* Platform and Format */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span 
                        className={`px-3 py-1 rounded-full text-white text-sm font-medium ${
                          platformColors[idea.platform] || 'bg-gray-500'
                        }`}
                      >
                        {idea.platform}
                      </span>
                      <span className="bg-primary text-text-primary px-2 py-1 rounded text-xs">
                        {formatTypes[idea.format] || idea.format}
                      </span>
                    </div>
                    <ArrowRight size={16} className="text-accent" />
                  </div>

                  {/* Format Title */}
                  <h4 className="font-medium text-text-primary">{idea.format}</h4>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {idea.description}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="primary">
                      <Copy size={14} className="mr-1" />
                      Create
                    </Button>
                    <Button size="sm" variant="outline">
                      <Calendar size={14} className="mr-1" />
                      Schedule
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tips Section */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Repurposing Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-medium text-text-primary">Content Transformation Tips</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Break long-form content into bite-sized pieces</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Adapt the tone for each platform's audience</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Use platform-specific features (hashtags, stories, etc.)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Optimize visual elements for each platform</span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-medium text-text-primary">Timing Strategy</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Space out repurposed content over time</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Consider optimal posting times for each platform</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Track performance to identify best formats</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                <span>Plan content calendars across platforms</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Empty State */}
      {repurposingIdeas.length === 0 && !isLoading && (
        <Card className="p-12 text-center">
          <Recycle size={64} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">Ready to Repurpose?</h3>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            Enter details about your successful content above, and we'll suggest ways to repurpose it for maximum reach across different platforms.
          </p>
          <Button onClick={() => document.querySelector('textarea').focus()}>
            Get Started
          </Button>
        </Card>
      )}
    </div>
  );
}