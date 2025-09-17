import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useAI() {
  const [isLoading, setIsLoading] = useState(false);

  const generateContentIdeas = async (niche, audience, platform = 'all') => {
    setIsLoading(true);
    try {
      // Demo data for now - replace with actual AI call in production
      const demoIdeas = [
        {
          id: 1,
          topic: "5 Common Mistakes in " + niche,
          platform: "Instagram",
          suggestedDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
          contentType: "Educational Post",
          engagement: "High"
        },
        {
          id: 2,
          topic: "Behind the Scenes: " + niche + " Process",
          platform: "TikTok",
          suggestedDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          contentType: "Behind the Scenes",
          engagement: "Medium"
        },
        {
          id: 3,
          topic: "Quick Tips for " + audience,
          platform: "LinkedIn",
          suggestedDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          contentType: "Tips & Tricks",
          engagement: "High"
        },
        {
          id: 4,
          topic: "Trending " + niche + " Tools Review",
          platform: "YouTube",
          suggestedDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
          contentType: "Review",
          engagement: "Medium"
        },
        {
          id: 5,
          topic: "Weekly " + niche + " Roundup",
          platform: "X",
          suggestedDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
          contentType: "News/Updates",
          engagement: "Low"
        }
      ];

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      return demoIdeas;
    } catch (error) {
      console.error('Error generating content ideas:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const generateContentBrief = async (topic, platform, audience) => {
    setIsLoading(true);
    try {
      // Demo brief - replace with actual AI call in production
      const brief = {
        title: topic,
        objective: `Create engaging ${platform} content that educates and entertains ${audience}`,
        targetAudience: audience,
        keyTalkingPoints: [
          "Hook: Start with a compelling question or statistic",
          "Main content: Provide 3-5 actionable insights",
          "Visual elements: Use engaging graphics or video clips",
          "Engagement: Ask questions to encourage comments"
        ],
        callToAction: "Ask viewers to share their own experiences in the comments",
        templateType: platform,
        estimatedEngagement: "Medium to High"
      };

      await new Promise(resolve => setTimeout(resolve, 1500));
      return brief;
    } catch (error) {
      console.error('Error generating content brief:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const generateRepurposingIdeas = async (originalContent) => {
    setIsLoading(true);
    try {
      const ideas = [
        {
          platform: "Instagram Stories",
          format: "Behind-the-scenes clips",
          description: "Break down the main post into story highlights"
        },
        {
          platform: "LinkedIn",
          format: "Professional article",
          description: "Expand into a detailed thought leadership piece"
        },
        {
          platform: "TikTok",
          format: "Quick tips video",
          description: "Create a 60-second version with key points"
        },
        {
          platform: "YouTube Shorts",
          format: "Educational snippet",
          description: "Turn key insights into vertical video format"
        }
      ];

      await new Promise(resolve => setTimeout(resolve, 1000));
      return ideas;
    } catch (error) {
      console.error('Error generating repurposing ideas:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    generateContentIdeas,
    generateContentBrief,
    generateRepurposingIdeas,
    isLoading
  };
}