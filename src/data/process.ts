export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  icon: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Understanding Your Essence',
    description: 'We immerse ourselves in who you are, your creative taste, your ideal audience, and your core objectives. No generic questionnaires—an authentic discovery of your vision.',
    deliverable: 'Visual Moodboard & Experience Blueprint',
    icon: 'Compass'
  },
  {
    number: '02',
    title: 'DEFINE',
    subtitle: 'Architecting the Narrative',
    description: 'We structure the storytelling flow, editorial layout, and technical requirements. We map every section to evoke specific emotional responses and clear calls to action.',
    deliverable: 'Content Strategy & Wireframe Architecture',
    icon: 'Layers'
  },
  {
    number: '03',
    title: 'DESIGN',
    subtitle: 'Crafting the Visual Identity',
    description: 'We compose the typography, glass textures, champagne palettes, and fluid motion. We shape every visual layer to look undeniably high-end and unmistakably yours.',
    deliverable: 'High-Fidelity Interactive Design & Prototypes',
    icon: 'Sparkles'
  },
  {
    number: '04',
    title: 'DELIVER',
    subtitle: 'Engineering & Launch',
    description: 'We engineer your site with modern web standards, ultra-smooth micro-interactions, responsive touch perfection, and instant global speeds. Then we launch your new presence.',
    deliverable: 'Production Deployment & Domain Live Link',
    icon: 'CheckCircle'
  }
];
