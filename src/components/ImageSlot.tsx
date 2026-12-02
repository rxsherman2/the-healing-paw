import { useState } from "react";

interface Props {
  src: string;       // путь внутри папки public, например "/images/hero-dog.jpg"
  alt: string;
  label: string;     // подпись в заглушке, пока фото нет
  className?: string;
}

export default function ImageSlot({ src, alt, label, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-100 p-6 text-center text-slate-500 ${className}`}>
        <span className="text-4xl">🖼️</span>
        <span className="mt-2 font-medium">{label}</span>
        <code className="mt-1 text-xs">public{src}</code>
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`rounded-3xl object-cover shadow-md ${className}`} />;
}
