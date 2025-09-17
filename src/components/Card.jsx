export function Card({ children, className = "", variant = "default" }) {
  const baseClasses = "rounded-lg border transition-all";
  
  const variants = {
    default: "bg-surface border-border shadow-card",
    elevated: "bg-surface border-border shadow-modal hover:shadow-lg"
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
}