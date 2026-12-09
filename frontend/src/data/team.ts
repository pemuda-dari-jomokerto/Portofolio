
import kricoImage from '../assets/team/krico.png';
import cagoImage from '../assets/team/cago.png';
import kawasakiImage from '../assets/team/kawasaki.png';
import estriperImage from '../assets/team/estriper.png';

import kricoBeforeImage from '../assets/team/krico-before.png';
import cagoBeforeImage from '../assets/team/cago-before.png';
import kawasakiBeforeImage from '../assets/team/kawasaki-before.png';
import estriperBeforeImage from '../assets/team/estriper-before.png';

// Human photos
import kricoPersonImage from '../assets/team/rico-person.png';
import cagoPersonImage from '../assets/team/cago-person.png';
import kawasakiPersonImage from '../assets/team/kawasaki-person.png';
import estriperPersonImage from '../assets/team/striper-person.png';

export interface TeamMember {
  id: number;
  character: string;
  realName: string;
  role: string;
  bio: string;
  personality: string;
  penguinBeforeImage: string | null;
  penguinImage: string | null;
  personImage: string | null;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    character: 'Krico',
    realName: 'Ir. Muhammad Akbar Alhariri',
    role: 'Team Member',
    bio: 'The unpredictable one. Always ready to bring ideas to life and get things done.',
    personality: 'CHAOTIC ENERGY',
    penguinBeforeImage: kricoBeforeImage,
    penguinImage: kricoImage,
    personImage: kricoPersonImage,
  },
  {
    id: 2,
    character: 'Cago',
    realName: 'Dr. Faqih Arifin Putra',
    role: 'Team Member',
    bio: 'A unique personality with a role that makes the team stronger.',
    personality: 'COMING SOON',
    penguinBeforeImage: cagoBeforeImage,
    penguinImage: cagoImage,
    personImage: cagoPersonImage,
  },
  {
    id: 3,
    character: 'Kawasaki',
    realName: 'Prof. Risman Hadi Nata',
    role: 'Team Member',
    bio: 'Bringing a different perspective and energy to the team.',
    personality: 'COMING SOON',
    penguinBeforeImage: kawasakiBeforeImage,
    penguinImage: kawasakiImage,
    personImage: kawasakiPersonImage,
  },
  {
    id: 4,
    character: 'Estriper',
    realName: 'Dr. Muhammad Jalaludin Rumi',
    role: 'Team Member',
    bio: 'Another important part of the squad, with a personality of their own.',
    personality: 'COMING SOON',
    penguinBeforeImage: estriperBeforeImage,
    penguinImage: estriperImage,
    personImage: estriperPersonImage,
  },
];
