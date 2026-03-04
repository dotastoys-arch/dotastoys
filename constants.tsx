
import React from 'react';
import { BookOpen, Calculator, Compass, Palette, Star, Trees, Shapes } from 'lucide-react';
import { Challenge } from './types';

export const LOGO_URL = './logo.png';
export const DOTAS_MISSION = './dotas_mission.png';
export const DOTAS_CHECKLIST = './dotas_checklist.png';
export const DOTAS_EXPLORER = './dotas_explorer.png';

export const SUBJECTS = [
  { 
    id: 'language', 
    name: 'Taal & Letters', 
    icon: <BookOpen className="w-8 h-8 text-white" />, 
    color: 'bg-[#F26101]', // Dotas Orange
    hoverColor: 'hover:bg-[#D45501]',
    description: 'Letters herkennen en eerste woordjes oefenen.'
  },
  { 
    id: 'logic', 
    name: 'Logica & Vormen', 
    icon: <Shapes className="w-8 h-8 text-white" />, 
    color: 'bg-[#4ABCF2]', // Dotas Blue
    hoverColor: 'hover:bg-[#39A8DB]',
    description: 'Puzzelen, vormen sorteren en logisch denken.'
  },
  { 
    id: 'nature', 
    name: 'Natuur & Bos', 
    icon: <Trees className="w-8 h-8 text-white" />, 
    color: 'bg-[#7BB032]', // Dotas Green
    hoverColor: 'hover:bg-[#689429]',
    description: 'Alles over dieren, planten en de buitenwereld.'
  },
  { 
    id: 'math', 
    name: 'Tellen & Cijfers', 
    icon: <Calculator className="w-8 h-8 text-white" />, 
    color: 'bg-[#FFB11A]', // Dotas Yellow
    hoverColor: 'hover:bg-[#E59F17]',
    description: 'Spelenderwijs leren rekenen met Dotas.'
  },
  { 
    id: 'stars', 
    name: 'Mijn Avontuur', 
    icon: <Compass className="w-8 h-8 text-white" />, 
    color: 'bg-[#4A3121]', // Dotas Brown
    hoverColor: 'hover:bg-[#352317]',
    description: 'Unieke verhalen speciaal voor jou gemaakt.'
  }
];

export const CHALLENGES: Challenge[] = [
  {
    id: 'c1',
    name: 'De Houten Blokken Toren',
    story: 'Hoi avonturier! Ik wil de hoogste toren van de wereld bouwen met mijn houten blokken. Help je me mee de juiste kleuren te vinden?',
    task: 'Zoek alle vierkante blokjes met de kleur blauw en zet ze op een rijtje.',
    reward: 15,
    physicalTip: 'Gebruik de houten blokken van Dotas om samen een toren te bouwen die even hoog is als de knie van je kind!',
    category: 'math',
    icon: '🧱'
  },
  {
    id: 'c2',
    name: 'Safari Letter-Zoeker',
    story: 'Brrrr-oem! In de jungle zijn letters verstopt achter de bomen. De leeuw zoekt de letter van zijn naam!',
    task: 'Zoek de letter "L" en "S" in de wirwar van takken.',
    reward: 20,
    physicalTip: 'Schrijf letters op kaartjes en verstop ze in de woonkamer. Gebruik een wc-rol als verrekijker!',
    category: 'language',
    icon: '🦒'
  },
  {
    id: 'c3',
    name: 'Vormen Sorteren',
    story: 'Oei! Alle speelgoedvormpjes liggen door elkaar. De schildpad wil ze graag in het juiste vakje hebben.',
    task: 'Sleep de cirkel, het vierkant en de driehoek naar hun eigen plekje.',
    reward: 10,
    physicalTip: 'Ouders, pak een bak met verschillende vormen speelgoed en laat je kind ze sorteren op kleur of vorm.',
    category: 'logic',
    icon: '🧩'
  },
  // ... overige uitdagingen behouden met Dotas-thema
];

export const AVATARS = [
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Felix&backgroundColor=f26101',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Lola&backgroundColor=4abcf2',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Bram&backgroundColor=7bb032',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Sara&backgroundColor=ffb11a',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Pim&backgroundColor=4a3121',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Mila&backgroundColor=f26101',
];
