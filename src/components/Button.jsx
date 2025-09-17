export function Button({ 
  children, 
  onClick, 
  variant = "primary", 
  size = "md",
  disabled = false,
  className = "",
  ...props 
}) {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-accent text-white hover:bg-accent/90",
    secondary: "bg-primary text-text-primary hover:bg-primary/80 border border-border",
    outline: "border border-border text-text-primary hover:bg-primary/50",
    ghost: "text-text-primary hover:bg-primary/30",
    destructive: "bg-red-600 text-white hover:bg-red-700"
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-6 text-base"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}