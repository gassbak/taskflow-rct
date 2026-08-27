function Badge({
  children,
  variant = "default",
  className = "",
}) {
  const variants = {
    default:
      "bg-slate-100 text-slate-700",

    blue:
      "bg-blue-100 text-blue-700",

    green:
      "bg-green-100 text-green-700",

    yellow:
      "bg-yellow-100 text-yellow-700",

    orange:
      "bg-orange-100 text-orange-700",

    red:
      "bg-red-100 text-red-700",

    purple:
      "bg-purple-100 text-purple-700",
  };

  return (
    <span
      className={`
        inline-flex items-center rounded-full
        px-2.5 py-1
        text-xs font-medium
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

export default Badge;