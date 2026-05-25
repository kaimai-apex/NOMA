import Image from "next/image";

interface ImageBandProps {
  src: string;
  alt: string;
  caption: string;
}

export function ImageBand({ src, alt, caption }: ImageBandProps) {
  return (
    <div className="relative h-[360px] w-full overflow-hidden md:h-[420px]">
      <Image src={src} alt={alt} fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/30 to-transparent" />
      <div className="absolute inset-0 flex items-end px-6 pb-8 md:px-12 md:pb-10">
        <p className="max-w-xl font-serif text-2xl font-bold text-white md:text-3xl">{caption}</p>
      </div>
    </div>
  );
}
