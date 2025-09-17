import { useState, useEffect } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { AIResponse } from './AIResponse';
import { useAI } from '../hooks/useAI';
import { Calendar, Clock, Target, Zap } from 'lucide-react';
import { format } from 'date-fns';

export function ContentCalendar() {
  const [contentIdeas, setContentIdeas] = useState([]);
  const [userPreferences, setUserPreferences] = useState({
    niche: 'Digital Marketing',
    audience: 'Small Business Owners',
    platforms: ['Instagram', 'LinkedIn', 'TikTok']
  });
  const { generateContentIdeas, isLoading } = useAI();

  const handleGenerateIdeas = async () => {
    try {
      const ideas = await generateContentIdeas(
        userPreferences.niche, 
        userPreferences.audience
      );
      setContentIdeas(ideas);
    } catch (error) {
      console.error('Failed to generate ideas:', error);
    }
  };

  const getPlatformColor = (platform) => {
    const colors = {
      'Instagram': 'bg-pink-500',
      'TikTok': 'bg-gray-800',
      'LinkedIn': 'bg-blue-600',
      'YouTube': 'bg-red-600',
      'X': 'bg-gray-700'
    };
    return colors[platform] || 'bg-gray-500';
  };

  const getEngagementColor = (engagement) => {
    const colors = {
      'High': 'text-green-400',
      'Medium': 'text-yellow-400',
      'Low': 'text-red-400'
    };
    return colors[engagement] || 'text-gray-400';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Content Calendar</h1>
          <p className="text-text-secondary mt-1">AI-powered content planning and scheduling</p>
        </div>
        <Button onClick={handleGenerateIdeas} disabled={isLoading}>
          <Zap size={16} className="mr-2" />
          Generate Ideas
        </Button>
      </div>

      {/* User Preferences */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Content Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Your Niche"
            value={userPreferences.niche}
            onChange={(e) => setUserPreferences(prev => ({
              ...prev,
              niche: e.target.value
            }))}
            placeholder="e.g., Digital Marketing"
          />
          <Input
            label="Target Audience"
            value={userPreferences.audience}
            onChange={(e) => setUserPreferences(prev => ({
              ...prev,
              audience: e.target.value
            }))}
            placeholder="e.g., Small Business Owners"
          />
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">
              Platforms
            </label>
            <div className="flex flex-wrap gap-2">
              {['Instagram', 'TikTok', 'LinkedIn', 'YouTube', 'X'].map(platform => (
                <button
                  key={platform}
                  onClick={() => {
                    setUserPreferences(prev => ({
                      ...prev,
                      platforms: prev.platforms.includes(platform)
                        ? prev.platforms.filter(p => p !== platform)
                        : [...prev.platforms, platform]
                    }));
                  }}
                  className={`px-3 py-1 rounded-md text-xs transition-all ${
                    userPreferences.platforms.includes(platform)
                      ? 'bg-accent text-white'
                      : 'bg-primary text-text-secondary border border-border'
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Generated Content Ideas */}
      {isLoading && (
        <AIResponse isLoading={true} />
      )}

      {contentIdeas.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">Generated Content Ideas</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {contentIdeas.map((idea) => (
              <Card key={idea.id} variant="elevated" className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h4 className="font-medium text-text-primary flex-1">{idea.topic}</h4>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getPlatformColor(idea.platform)} text-white`}>
                      {idea.platform}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{format(idea.suggestedDate, 'MMM dd')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target size={14} />
                      <span>{idea.contentType}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`font-medium ${getEngagementColor(idea.engagement)}`}>
                        {idea.engagement} Engagement
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Create Brief
                    </Button>
                    <Button size="sm" variant="ghost">
                      Schedule
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {contentIdeas.length === 0 && !isLoading && (
        <Card className="p-8 text-center">
          <Calendar size={48} className="mx-auto text-text-secondary mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No Content Ideas Yet</h3>
          <p className="text-text-secondary mb-4">
            Click "Generate Ideas" to create AI-powered content suggestions based on your preferences.
          </p>
          <Button onClick={handleGenerateIdeas}>
            <Zap size={16} className="mr-2" />
            Get Started
          </Button>
        </Card>
      )}
    </div>
  );
}