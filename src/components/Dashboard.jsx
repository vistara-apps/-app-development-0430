import { Card } from './Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Calendar, FileText, Zap, Users, Target } from 'lucide-react';

const mockAnalytics = {
  weeklyEngagement: [
    { day: 'Mon', engagement: 120 },
    { day: 'Tue', engagement: 156 },
    { day: 'Wed', engagement: 89 },
    { day: 'Thu', engagement: 234 },
    { day: 'Fri', engagement: 198 },
    { day: 'Sat', engagement: 287 },
    { day: 'Sun', engagement: 156 }
  ],
  platformDistribution: [
    { name: 'Instagram', value: 35, color: '#E1306C' },
    { name: 'LinkedIn', value: 25, color: '#0077B5' },
    { name: 'TikTok', value: 20, color: '#000000' },
    { name: 'YouTube', value: 15, color: '#FF0000' },
    { name: 'X', value: 5, color: '#1DA1F2' }
  ],
  contentPerformance: [
    { month: 'Jan', posts: 24, engagement: 1200 },
    { month: 'Feb', posts: 28, engagement: 1567 },
    { month: 'Mar', posts: 31, engagement: 1890 },
    { month: 'Apr', posts: 26, engagement: 2100 },
    { month: 'May', posts: 30, engagement: 2456 },
    { month: 'Jun', posts: 29, engagement: 2789 }
  ]
};

const stats = [
  {
    title: 'Content Ideas Generated',
    value: '247',
    change: '+12%',
    icon: Zap,
    color: 'text-accent'
  },
  {
    title: 'Posts Scheduled',
    value: '56',
    change: '+8%',
    icon: Calendar,
    color: 'text-blue-400'
  },
  {
    title: 'Content Briefs',
    value: '89',
    change: '+23%',
    icon: FileText,
    color: 'text-green-400'
  },
  {
    title: 'Total Engagement',
    value: '12.4K',
    change: '+15%',
    icon: TrendingUp,
    color: 'text-yellow-400'
  }
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1">Overview of your content performance and planning</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                  <p className="text-green-400 text-sm mt-1">{stat.change} from last month</p>
                </div>
                <div className={`p-3 rounded-lg bg-primary/50 ${stat.color}`}>
                  <Icon size={24} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Engagement */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Weekly Engagement</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockAnalytics.weeklyEngagement}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 30%)" />
              <XAxis dataKey="day" stroke="hsl(0, 0%, 75%)" />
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

        {/* Platform Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Platform Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={mockAnalytics.platformDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {mockAnalytics.platformDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(220, 20%, 18%)',
                  border: '1px solid hsl(220, 20%, 30%)',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-4">
            {mockAnalytics.platformDistribution.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-text-secondary">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Content Performance Trend */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Content Performance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockAnalytics.contentPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 30%)" />
              <XAxis dataKey="month" stroke="hsl(0, 0%, 75%)" />
              <YAxis yAxisId="left" stroke="hsl(0, 0%, 75%)" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(0, 0%, 75%)" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(220, 20%, 18%)',
                  border: '1px solid hsl(220, 20%, 30%)',
                  borderRadius: '8px'
                }}
              />
              <Bar yAxisId="left" dataKey="posts" fill="hsl(220, 60%, 60%)" radius={[4, 4, 0, 0]} />
              <Line 
                yAxisId="right" 
                type="monotone" 
                dataKey="engagement" 
                stroke="hsl(270, 60%, 60%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(270, 60%, 60%)', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'Generated 5 new content ideas', time: '2 hours ago', type: 'generate' },
            { action: 'Scheduled Instagram post for tomorrow', time: '4 hours ago', type: 'schedule' },
            { action: 'Created content brief for LinkedIn article', time: '6 hours ago', type: 'brief' },
            { action: 'Published TikTok video', time: '1 day ago', type: 'publish' },
            { action: 'Generated repurposing suggestions', time: '2 days ago', type: 'repurpose' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-primary/30">
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <div className="flex-1">
                <p className="text-text-primary text-sm">{activity.action}</p>
                <p className="text-text-secondary text-xs mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}