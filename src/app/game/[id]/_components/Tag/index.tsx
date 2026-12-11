export default function Tag({ text }: { text: string }) {
  return (
    <div className="bg-slate-200 py-1 px-3 rounded-sm hover:font-bold transition-all cursor-pointer">
      <span>{text}</span>
    </div>
  );
}
