import Image from 'next/image';
import {Code2, type LucideIcon} from 'lucide-react';

const logos: Record<string, string> = {
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'C++': 'cplusplus',
  'Node.js': 'nodejs',
  Express: 'express',
  React: 'react',
  'Tailwind CSS': 'tailwindcss',
  HTML5: 'html5',
  CSS3: 'css3',
  PostgreSQL: 'postgresql',
  MySQL: 'mysql',
  MongoDB: 'mongodb',
  Prisma: 'prisma',
  'Prisma ORM': 'prisma',
  Mongoose: 'mongoose',
  Redis: 'redis',
  Docker: 'docker',
  'AWS EC2': 'amazonwebservices',
  Nginx: 'nginx',
  Linux: 'linux',
  Git: 'git',
  GitHub: 'github',
  Vercel: 'vercel',
  Jest: 'jest',
  Postman: 'postman',
  'VS Code': 'vscode',
};

export function TechIcon({name, size = 24, fallback: Fallback = Code2}: {name: string; size?: number; fallback?: LucideIcon}) {
  const logo = logos[name];
  return logo
    ? <Image src={`/icons/tech/${logo}.svg`} alt="" width={size} height={size}/>
    : <Fallback size={size} aria-hidden="true"/>;
}
