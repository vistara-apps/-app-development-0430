export function Input({ 
  label, 
  error, 
  variant = "default",
  className = "",
  ...props 
}) {
  const baseClasses = "w-full px-3 py-2 bg-primary border border-border rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all";
  
  const variants = {
    default: "",
    textarea: "min-h-[100px] resize-y"
  };

  const Component = variant === "textarea" ? "textarea" : "input";

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <Component
        className={`${baseClasses} ${variants[variant]} ${className}`}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}