function ProgressBar({
  value = 0,
  label,
  showValue = true,
  size = "md",
}) {
  const safeValue = Math.min(
    100,
    Math.max(0, value)
  );

  const sizes = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3",
  };

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between">
          {label && (
            <span className="text-sm font-medium text-slate-700">
              {label}
            </span>
          )}

          {showValue && (
            <span className="text-sm font-semibold text-slate-700">
              {safeValue}%
            </span>
          )}
        </div>
      )}

      <div
        className={`
          w-full overflow-hidden rounded-full
          bg-slate-200
          ${sizes[size]}
        `}
      >
        <div
          className={`
            h-full rounded-full
            bg-blue-600
            transition-all duration-500
          `}
          style={{
            width: `${safeValue}%`,
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;