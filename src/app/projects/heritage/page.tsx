import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { pageMetadata } from '../../../data/site';
import { HERITAGE_INTRO, heritageModels } from '../../../data/heritage';
import { ModelViewer } from '../../../components/ModelViewer';

export const metadata = pageMetadata(
  '3D Heritage Collection',
  'Interactive 3D models of landmarks and historic artifacts, reconstructed with photogrammetry by Andreas Rokopanos.',
  '/projects/heritage',
);

export default function HeritagePage() {
  return (
    <main className="w-full max-w-7xl px-4 sm:px-8 text-white">
      <div className="max-h-[calc(100dvh-9rem)] overflow-y-auto w-full py-2">
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs tracking-widest text-white/70 hover:text-white transition-colors">
          <ArrowLeft size={14} aria-hidden /> ALL PROJECTS
        </Link>

        <div className="text-center border-t border-b border-white py-6 mt-4 mb-8 max-w-2xl mx-auto">
          <h1 className="text-2xl tracking-widest">3D HERITAGE COLLECTION</h1>
          <p className="text-sm tracking-wide mt-3 text-white/80 leading-relaxed px-2">{HERITAGE_INTRO}</p>
        </div>

        {/* Flex wrap rather than grid so a short last row (or a single model) stays centred */}
        <ul className="flex flex-wrap justify-center gap-6" aria-label="3D models">
          {heritageModels.map(m => (
            <li key={m.id} className="w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <Link
                href={`/projects/heritage/${m.id}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/12 bg-[#111]/85 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-1 hover:border-white/30"
              >
                <ModelViewer src={m.file} alt={`3D model of the ${m.title}`} orientation={m.orientation} variant="preview" className="w-full h-64 bg-white/5" />
                <div className="p-5 flex flex-col gap-1">
                  <span className="text-[10px] tracking-widest uppercase text-white/60">{m.category}{m.period && ` · ${m.period}`}</span>
                  <h2 className="text-lg font-semibold tracking-wide">{m.title}</h2>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
