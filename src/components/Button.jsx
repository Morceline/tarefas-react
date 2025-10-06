function Button({
  className = "",
  children,
  full = false,
  icon = false,
  transparent = false,
  ...rest
}) {
  const base = transparent
    ? "p-0 text-slate-100"
    : "bg-slate-400 p-2 rounded-md text-white";
  const fullClass = full ? "w-full" : "";
  const iconClass = icon
    ? "p-2 w-10 h-10 flex items-center justify-center"
    : "";
  const merged = `${base} ${fullClass} ${iconClass} ${className}`.trim();
  return (
    <button {...rest} className={merged}>
      {children}
    </button>
  );
}

export default Button;
