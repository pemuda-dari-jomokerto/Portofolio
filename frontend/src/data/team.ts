
export interface TeamMember {
  id: number;
  character: string;
  realName: string;
  role: string;
  bio: string;
  personality: string;
  penguinImage: string | null;
  personImage: string | null;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    character: 'Rico',
    realName: 'Faqih',
    role: 'Team Member',
    bio: 'The unpredictable one. Always ready to bring ideas to life and get things done.',
    personality: 'CHAOTIC ENERGY',
    penguinImage: null,
    personImage: null,
  },
  {
    id: 2,
    character: 'Cago',
    realName: 'Nama Anggota 2',
    role: 'Team Member',
    bio: 'A unique personality with a role that makes the team stronger.',
    personality: 'COMING SOON',
    penguinImage: null,
    personImage: null,
  },
  {
    id: 3,
    character: 'Kawasaki',
    realName: 'Nama Anggota 3',
    role: 'Team Member',
    bio: 'Bringing a different perspective and energy to the team.',
    personality: 'COMING SOON',
    penguinImage: null,
    personImage: null,
  },
  {
    id: 4,
    character: 'Striper',
    realName: 'Nama Anggota 4',
    role: 'Team Member',
    bio: 'Another important part of the squad, with a personality of their own.',
    personality: 'COMING SOON',
    penguinImage: null,
    personImage: null,
  },
];
