import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { pageMetadata } from '../../../../data/site';
import { heritageModels } from '../../../../data/heritage';
import { ModelViewer } from '../../../../components/ModelViewer';

// Static export: only the models listed in heritage.ts get a page.
export const dynamicParams = false;

export function generateStaticParams() {
  return heritageModels.map(m => ({ id: m.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const model = heritageModels.find(m => m.id === id);
  if (!model) return {};
  return pageMetadata(
    `${model.title} (3D model)`,
    `Interactive 3D model of the ${model.title}, reconstructed with photogrammetry by Andreas Rokopanos.`,
    `/projects/heritage/${model.id}`,
  );
}

export default async function HeritageModelPage({ params }: Props) {
  const { id } = await params;
  const model = heritageModels.find(m => m.id === id);
  if (!model) notFound();

  const facts = Object.entries({
    Location: model.location,
    Period: model.period,
    ...model.details,
  }).filter((entry): entry is [string, string] => !!entry[1]);

  return (
    <main className="w-full max-w-screen-2xl px-4 sm:px-8 text-white">
      <div className="max-h-[calc(100dvh-9rem)] overflow-y-auto w-full py-2">
        <Link href="/projects/heritage" className="inline-flex items-center gap-1.5 text-xs tracking-widest text-white/70 hover:text-white transition-colors">
          <ArrowLeft size={14} aria-hidden /> 3D HERITAGE COLLECTION
        </Link>

        <div className="grid gap-6 md:gap-8 md:grid-cols-[1.8fr_1fr] mt-4">
          <div>
            <ModelViewer
              src={model.file}
              alt={`3D model of the ${model.title}`}
              orientation={model.orientation}
              className="w-full h-[55dvh] md:h-[calc(100dvh-14rem)] min-h-80 rounded-xl border border-white/12 bg-white/5"
            />
            <p className="mt-2 text-[11px] tracking-widest text-white/60">DRAG TO ROTATE · SCROLL OR PINCH TO ZOOM · RIGHT-DRAG TO MOVE</p>
          </div>

          <div className="rounded-xl border border-white/12 bg-[#111]/85 backdrop-blur-sm p-6 self-start">
            <span className="text-[10px] tracking-widest uppercase text-white/60">{model.category}</span>
            <h1 className="text-2xl font-semibold tracking-wide mt-1 leading-tight">{model.title}</h1>
            <p className="text-white/80 text-sm leading-relaxed mt-4">{model.description}</p>
            {facts.length > 0 && (
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 mt-6 pt-4 border-t border-white/10 text-sm">
                {facts.map(([label, value]) => (
                  <React.Fragment key={label}>
                    <dt className="text-white/55 text-xs tracking-widest uppercase pt-0.5">{label}</dt>
                    <dd className="text-white/85">{value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
