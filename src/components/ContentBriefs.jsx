import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { AIResponse } from './AIResponse';
import { useAI } from '../hooks/useAI';
import { FileText, Target, Users, Lightbulb, MessageSquare, Sparkles } from 'lucide-react';

export function ContentBriefs() {
  const [briefs, setBriefs] = useState([]);
  const [selectedBrief, setSelectedBrief] = useState(null);
  const [formData, setFormData] = useState({
    topic: '',
    platform: 'Instagram',
    audience: ''
  });
  const { generateContentBrief, isLoading } = useAI();

  const handleGenerateBrief = async () => {
    if (!formData.topic || !formData.audience) return;
    
    try {
      const brief = await generateContentBrief(
        formData.topic,
        formData.platform,
        formData.audience
      );
      
      const newBrief = {
        id: Date.now(),
        ...brief,
        createdAt: new Date(),
        platform: formData.platform
      };
      
      setBriefs(prev => [newBrief, ...prev]);
      setSelectedBrief(newBrief);
      
      // Reset form
      setFormData({
        topic: '',
        platform: 'Instagram',
        audience: ''
      });
    } catch (error) {
      console.error('Failed to generate brief:', error);
    }
  };

  const platforms = ['Instagram', 'TikTok', 'LinkedIn', 'YouTube', 'X'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Content Briefs</h1>
        <p className="text-text-secondary mt-1">AI-generated templates and briefs for consistent content</p>
      </div>

      {/* Brief Generator Form */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Sparkles size={20} className="text-accent" />
          Generate New Brief
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            label="Content Topic"
            value={formData.topic}
            onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
            placeholder="e.g., 5 Social Media Trends for 2024"
          />
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">Platform</label>
            <select
              value={formData.platform}
              onChange={(e) => setFormData(prev => ({ ...prev, platform: e.target.value }))}
              className="w-full px-3 py-2 bg-primary border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              {platforms.map(platform => (
                <option key={platform} value={platform}>{platform}</option>
              ))}
            </select>
          </div>
          
          <Input
            label="Target Audience"
            value={formData.audience}
            onChange={(e) => setFormData(prev => ({ ...prev, audience: e.target.value }))}
            placeholder="e.g., Small business owners"
          />
        </div>
        
        <Button 
          onClick={handleGenerateBrief}
          disabled={isLoading || !formData.topic || !formData.audience}
        >
          <FileText size={16} className="mr-2" />
          Generate Brief
        </Button>
      </Card>

      {/* Loading State */}
      {isLoading && (
        <AIResponse isLoading={true} />
      )}

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Briefs List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">Recent Briefs</h3>
          
          {briefs.length === 0 ? (
            <Card className="p-6 text-center">
              <FileText size={48} className="mx-auto text-text-secondary mb-4" />
              <p className="text-text-secondary">No briefs yet. Generate your first one!</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {briefs.map((brief) => (
                <Card 
                  key={brief.id}
                  className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                    selectedBrief?.id === brief.id ? 'ring-2 ring-accent' : ''
                  }`}
                  onClick={() => setSelectedBrief(brief)}
                >
                  <h4 className="font-medium text-text-primary text-sm mb-2 line-clamp-2">
                    {brief.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span className="bg-primary px-2 py-1 rounded">{brief.platform}</span>
                    <span>{brief.createdAt?.toLocaleDateString()}</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Brief Details */}
        <div className="lg:col-span-2">
          {selectedBrief ? (
            <Card className="p-6">
              <div className="space-y-6">
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-semibold text-text-primary">{selectedBrief.title}</h2>
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm">
                      {selectedBrief.platform}
                    </span>
                  </div>
                  <p className="text-text-secondary">
                    Created {selectedBrief.createdAt?.toLocaleDateString()}
                  </p>
                </div>

                {/* Objective */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Target size={18} className="text-accent" />
                    <h3 className="font-medium text-text-primary">Objective</h3>
                  </div>
                  <p className="text-text-secondary pl-6">{selectedBrief.objective}</p>
                </div>

                {/* Target Audience */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-accent" />
                    <h3 className="font-medium text-text-primary">Target Audience</h3>
                  </div>
                  <p className="text-text-secondary pl-6">{selectedBrief.targetAudience}</p>
                </div>

                {/* Key Talking Points */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Lightbulb size={18} className="text-accent" />
                    <h3 className="font-medium text-text-primary">Key Talking Points</h3>
                  </div>
                  <ul className="space-y-2 pl-6">
                    {selectedBrief.keyTalkingPoints?.map((point, index) => (
                      <li key={index} className="text-text-secondary flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to Action */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare size={18} className="text-accent" />
                    <h3 className="font-medium text-text-primary">Call to Action</h3>
                  </div>
                  <p className="text-text-secondary pl-6">{selectedBrief.callToAction}</p>
                </div>

                {/* Estimated Engagement */}
                {selectedBrief.estimatedEngagement && (
                  <div className="bg-primary/30 rounded-lg p-4">
                    <h4 className="font-medium text-text-primary mb-2">Expected Performance</h4>
                    <p className="text-text-secondary">{selectedBrief.estimatedEngagement} engagement potential</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button variant="primary">
                    Create Content
                  </Button>
                  <Button variant="outline">
                    Schedule Post
                  </Button>
                  <Button variant="ghost">
                    Edit Brief
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-12 text-center">
              <FileText size={64} className="mx-auto text-text-secondary mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">Select a Brief</h3>
              <p className="text-text-secondary">
                Choose a brief from the list to view its details, or generate a new one.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}