/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: 'Frontend' | 'Backend' | 'Full-Stack' | 'Analytics';
  liveUrl?: string;
  githubUrl?: string;
  isFeatured: boolean;
  likes: number;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'read' | 'unread';
  replies?: string[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface UserSession {
  email: string;
  name: string;
  role: 'admin' | 'guest';
}

export interface AuthState {
  user: UserSession | null;
  isAuthenticated: boolean;
}
