type CodeWindowProps = {
  title: string;
  children: React.ReactNode;
};

export default function CodeWindow({ title, children }: CodeWindowProps) {
  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
      <div className="bg-slate-800 px-5 py-3 text-sm text-slate-400">
        {title}
      </div>
      <div className="p-6 sm:p-12">{children}</div>
    </div>
  );
}