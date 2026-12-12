// 3D heritage collection: source of truth for /projects/heritage and its model pages.
// To add a model: put the compressed .glb in public/models/ and add an entry below.
// `id` becomes the page URL (/projects/heritage/<id>): lowercase letters, numbers and dashes.

export interface HeritageModel {
  id: string;
  title: string;
  file: string; // path under public, e.g. '/models/name.glb'
  // model-viewer orientation, "roll pitch yaw". Metashape exports are Z-up, so they need '0deg 90deg 0deg'.
  orientation?: string;
  category: 'Artifact' | 'Landmark';
  location?: string;
  period?: string;
  description: string;
  details?: Record<string, string>;
}

export const HERITAGE_INTRO =
  'Landmarks and historic artifacts I reconstruct in 3D with photogrammetry, as part of my work in Digital Humanities. Drag to rotate each model and explore it from every side.';

export const heritageModels: HeritageModel[] = [
  {
    id: 'jockey-of-artemision',
    title: 'Jockey of Artemision',
    file: '/models/jockey-of-artemision.glb',
    orientation: '0deg 90deg 0deg',
    category: 'Artifact',
    location: 'National Archaeological Museum, Athens',
    period: 'Hellenistic, c. 150–140 BC',
    description:
      'A bronze statue of a young boy riding a galloping horse. It was found in pieces in an ancient shipwreck off Cape Artemision, Euboea, and recovered between 1926 and 1937. The boy and the horse were later reassembled, and the group is one of the few large Greek bronzes to survive.',
    details: {
      Material: 'Bronze',
      Found: 'Shipwreck off Cape Artemision, Greece',
      'Made with': 'Photogrammetry (Agisoft Metashape)',
    },
  },
];
