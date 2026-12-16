export type Lang = 'uz' | 'en';

export interface Profile {
  _id: string;
  ism: string;
  familyam: string;
  shior: string;
  aboutMe: string;
  rasm: string;
  resume?: string;
  resumeDownloads: number;
}

export interface Project {
  _id: string;
  name: string;
  slug?: string;
  link?: string;
  izoh: string;
  logo?: string;
  photos: string[];
  thumbnails: string[];
  order: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProjectsResponse {
  data: Project[];
  pagination: Pagination;
}

export interface Skill {
  _id: string;
  name: string;
  level?: string;
  icon?: string;
  order: number;
}

export interface Experience {
  _id: string;
  name: string;
  qisqaIzoh: string;
  work: string;
  year: string;
}

export interface Contact {
  phone?: string;
  linkedin?: string;
  telegram?: string;
  email?: string;
}

export interface MessagePayload {
  name: string;
  phone: string;
  email?: string;
  message: string;
}
