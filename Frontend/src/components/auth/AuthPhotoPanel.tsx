"use client";
import Image from "next/image";
import { R } from "@/components/ui/styles";
import { IMAGES, POSITIONS, type PanelCopy } from "./constants";

export default function AuthPhotoPanel({
  panelIndex,
  copy,
}: {
  panelIndex: number;
  copy: PanelCopy[];
}) {
  const panel = copy[panelIndex];

  return (
    <aside className="hidden p-4 lg:block">
      <div
        className="relative h-[calc(100svh-2rem)] overflow-hidden rounded-[2rem] bg-neutral-900 text-white"
        style={{
          // concave notch in the top-left corner
          WebkitMaskImage:
            "radial-gradient(circle 44px at 0 0, transparent 43px, #000 44px)",
          maskImage:
            "radial-gradient(circle 44px at 0 0, transparent 43px, #000 44px)",
        }}
      >
        {/*
          Lazy loading on purpose: the aside is display:none below `lg`, so phones
          never download these. On desktop both are in view, so the second photo
          is already cached when the success state fades it in.
        */}
        {IMAGES.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            aria-hidden="true"
            fill
            sizes="50vw"
            quality={80}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            style={{ objectPosition: POSITIONS[i] }}
            className={`object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
              panelIndex === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10"
        />

        <div className="absolute bottom-0 left-0 right-0 p-10 xl:p-12">
          {/* key restarts the fade-in animation when the copy changes */}
          <div key={panelIndex} className="m-rise">
            <h2 className="f-head max-w-xl text-4xl font-bold leading-[1.05] xl:text-5xl">
              {panel.title}
            </h2>
            <p className="mt-3 max-w-md text-sm text-white/85 xl:text-base">
              {panel.text}
            </p>
            <ul className="mt-7 flex flex-wrap gap-3 text-sm font-medium">
              {panel.badges.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className={`flex items-center gap-2 ${R} border border-white/40 bg-white/10 px-4 py-2.5 backdrop-blur-md`}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}
