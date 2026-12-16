import type {
  Contact,
  Experience,
  Lang,
  MessagePayload,
  Profile,
  ProjectsResponse,
  Skill,
} from './types';

import { mark } from '../lib/perf';

export const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:4000').replace(/\/$/, '');

export class ApiError extends Error {
  status: number;
  fields?: string[];
  constructor(message: string, status: number, fields?: string[]) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const t0 = performance.now();
  mark(`so'rov yuborildi   ${path}`);
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new ApiError('NETWORK', 0);
  }
  const body = await res.json().catch(() => null);
  mark(`javob keldi       ${path}  [${res.status}, ${Math.round(performance.now() - t0)} ms]`);
  if (!res.ok) {
    throw new ApiError(body?.error ?? res.statusText, res.status, body?.fields);
  }
  return body as T;
}

export const api = {
  profile: (lang: Lang) => request<Profile | null>(`/api/profile?lang=${lang}`),
  projects: (lang: Lang) => request<ProjectsResponse>(`/api/projects?lang=${lang}&limit=50`),
  skills: () => request<Skill[]>('/api/skills'),
  experience: (lang: Lang) => request<Experience[]>(`/api/experience?lang=${lang}`),
  contact: () => request<Contact | null>('/api/contact'),
  sendMessage: (payload: MessagePayload) =>
    request<{ message: string }>('/api/contact_m', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  resumeUrl: `${API_URL}/api/profile/resume`,
};
