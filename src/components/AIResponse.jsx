import { Loader2, Sparkles } from 'lucide-react';

export function AIResponse({ children, variant = "default", isLoading = false }) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8 text-text-secondary">
        <Loader2 size={24} className="animate-spin mr-3" />
        <span>AI is generating content...</span>
      </div>
    );
  }

  const variants = {
    default: "bg-surface border border-border rounded-lg p-4",
    loading: "bg-surface border border-border rounded-lg p-4 animate-pulse"
  };

  return (
    <div className={variants[variant]}>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={16} className="text-accent" />
        <span className="text-sm font-medium text-accent">AI Generated</span>
      </div>
      {children}
    </div>
  );
}