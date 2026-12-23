/** Section name with the blue line in front. */
export default function Label({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-medium uppercase tracking-wide ${dark ? 'text-white' : 'text-neutral-800'}`}>
      <span className={`h-[3px] w-9 ${dark ? 'bg-[#8fa0ff]' : 'bg-accent'}`} />
      {children}
    </p>
  );
}
