import { Card } from './Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { TrendingUp, Eye, Heart, MessageCircle, Share, Calendar } from 'lucide-react';

const mockData = {
  platformPerformance: [
    { platform: 'Instagram', posts: 24, engagement: 3200, reach: 15000, clicks: 890 },
    { platform: 'LinkedIn', posts: 18, engagement: 2100, reach: 8500, clicks: 650 },
    { platform: 'TikTok', posts: 31, engagement: 4800, reach: 22000, clicks: 1200 },
    { platform: 'YouTube', posts: 8, engagement: 1800, reach: 12000, clicks: 980 },
    { platform: 'X', posts: 45, engagement: 1500, reach: 6000, clicks: 420 }
  ],
  engagementTrend: [
    { date: '2024-01-01', likes: 120, comments: 45, shares: 23 },
    { date: '2024-01-02', likes: 156, comments: 52, shares: 31 },
    { date: '2024-01-03', likes: 189, comments: 38, shares: 19 },
    { date: '2024-01-04', likes: 234, comments: 67, shares: 42 },
    { date: '2024-01-05', likes: 198, comments: 55, shares: 28 },
    { date: '2024-01-06', likes: 287, comments: 89, shares: 55 },
    { date: '2024-01-07', likes: 245, comments: 71, shares: 38 }
  ],
  bestPerformingContent: [
    {
      id: 1,
      title: "5 Social Media Trends for 2024",
      platform: "LinkedIn",
      engagement: 892,
      reach: 4500,
      published: "2024-01-05"
    },
    {
      id: 2,
      title: "Quick TikTok Marketing Tips",
      platform: "TikTok",
      engagement: 1234,
      reach: 8900,
      published: "2024-01-04"
    },
    {
      id: 3,
      title: "Behind the Scenes: Content Creation",
      platform: "Instagram",
      engagement: 567,
      reach: 3200,
      published: "2024-01-03"
    }
  ],
  abTestSuggestions: [
    {
      suggestion: "Test posting at 9 AM vs 2 PM for Instagram",
      potential: "15% engagement increase",
      confidence: "High"
    },
    {
      suggestion: "Compare carousel vs single image posts",
      potential: "20% better reach",
      confidence: "Medium"
    },
    {
      suggestion: "Test different CTA phrases",
      potential: "12% more clicks",
      confidence: "High"
    }
  ]
};

export function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
        <p className="text-text-secondary mt-1">Performance insights and optimization suggestions</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reach', value: '63.5K', change: '+18%', icon: Eye, color: 'text-blue-400' },
          { label: 'Engagement Rate', value: '4.2%', change: '+0.8%', icon: Heart, color: 'text-red-400' },
          { label: 'Total Comments', value: '1.2K', change: '+25%', icon: MessageCircle, color: 'text-green-400' },
          { label: 'Shares', value: '456', change: '+12%', icon: Share, color: 'text-yellow-400' }
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm">{metric.label}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{metric.value}</p>
                  <p className="text-green-400 text-sm mt-1">{metric.change} vs last period</p>
                </div>
                <div className={`p-3 rounded-lg bg-primary/50 ${metric.color}`}>
                  <Icon size={24} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Performance */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Platform Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockData.platformPerformance} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 30%)" />
              <XAxis dataKey="platform" stroke="hsl(0, 0%, 75%)" />
              <YAxis stroke="hsl(0, 0%, 75%)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(220, 20%, 18%)',
                  border: '1px solid hsl(220, 20%, 30%)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="engagement" fill="hsl(270, 60%, 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Engagement Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Engagement Trend (7 days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mockData.engagementTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 30%)" />
              <XAxis 
                dataKey="date" 
                stroke="hsl(0, 0%, 75%)"
                tickFormatter={(value) => new Date(value).getDate()}
              />
              <YAxis stroke="hsl(0, 0%, 75%)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(220, 20%, 18%)',
                  border: '1px solid hsl(220, 20%, 30%)',
                  borderRadius: '8px'
                }}
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
              />
              <Area 
                type="monotone" 
                dataKey="likes" 
                stackId="1" 
                stroke="hsl(270, 60%, 60%)" 
                fill="hsl(270, 60%, 60%)" 
                fillOpacity={0.7}
              />
              <Area 
                type="monotone" 
                dataKey="comments" 
                stackId="1" 
                stroke="hsl(220, 60%, 60%)" 
                fill="hsl(220, 60%, 60%)" 
                fillOpacity={0.7}
              />
              <Area 
                type="monotone" 
                dataKey="shares" 
                stackId="1" 
                stroke="hsl(120, 60%, 60%)" 
                fill="hsl(120, 60%, 60%)" 
                fillOpacity={0.7}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Best Performing Content */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Best Performing Content</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-text-primary font-medium">Content</th>
                <th className="text-left py-3 px-4 text-text-primary font-medium">Platform</th>
                <th className="text-left py-3 px-4 text-text-primary font-medium">Engagement</th>
                <th className="text-left py-3 px-4 text-text-primary font-medium">Reach</th>
                <th className="text-left py-3 px-4 text-text-primary font-medium">Published</th>
              </tr>
            </thead>
            <tbody>
              {mockData.bestPerformingContent.map((content) => (
                <tr key={content.id} className="border-b border-border/50">
                  <td className="py-3 px-4 text-text-primary">{content.title}</td>
                  <td className="py-3 px-4">
                    <span className="bg-accent/20 text-accent px-2 py-1 rounded-full text-xs">
                      {content.platform}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{content.engagement.toLocaleString()}</td>
                  <td className="py-3 px-4 text-text-secondary">{content.reach.toLocaleString()}</td>
                  <td className="py-3 px-4 text-text-secondary">
                    {new Date(content.published).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* A/B Test Suggestions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-accent" />
          A/B Testing Suggestions
        </h3>
        <div className="space-y-4">
          {mockData.abTestSuggestions.map((test, index) => (
            <div key={index} className="bg-primary/30 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary mb-1">{test.suggestion}</h4>
                  <p className="text-green-400 text-sm">Potential: {test.potential}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    test.confidence === 'High' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {test.confidence} Confidence
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}