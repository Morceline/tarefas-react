function Title({ children, className = "" }) {
  const base = "text-3xl text-slate-100 font-bold text-center";
  return <h1 className={`${base} ${className}`.trim()}>{children}</h1>;
}

//Usar mais componentes funcionais em vez de classes, pois são mais simples e fáceis de entender, além de estarem entrando em desuso.

export default Title;
