function Input({ className = "", full = false, ...rest }) {
  const base = "border border-slate-300 outline-slate-400 px-4 py-2 rounded-md";
  const fullClass = full ? "w-full" : "";
  const merged = `${base} ${fullClass} ${className}`.trim();
  return <input className={merged} {...rest} />;
}

export default Input;
