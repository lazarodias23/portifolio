import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  features: string[];
  icon: LucideIcon;
}

export interface BenefitItem {
  id: number;
  text: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export type ProjectCategory = 'Todos' | 'Landing Pages' | 'Institucionais' | 'E-commerces' | 'Links de Bio';

export interface ProjectItem {
  id: number;
  title: string;
  category: ProjectCategory;
  imageUrl: string;
  link?: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatarUrl?: string;
}