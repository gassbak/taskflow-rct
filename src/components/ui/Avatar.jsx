function Avatar({
  src,
  name = "Utilisateur",
  size = "md",
}) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };

  const getInitials = (value) => {
    return value
      .split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`rounded-full object-cover ${sizes[size]}`}
      />
    );
  }

  return (
    <div
      className={`
        flex
        items-center
        justify-center
        rounded-full
        bg-blue-100
        font-semibold
        text-blue-700
        ${sizes[size]}
      `}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}

export default Avatar;