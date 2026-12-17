export type Course = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All levels';
  duration: string;
  delivery_method: string;
  fee: number | null;
  currency: string;
  objectives: string[];
  modules: string[];
  prerequisites: string[];
  tools: string[];
  is_published: boolean;
  is_featured: boolean;
  is_sample: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: 'student' | 'admin';
  is_active: boolean;
  created_at: string;
};

export type Registration = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  course_id: string | null;
  course_title: string;
  learning_method: string;
  preferred_intake: string;
  experience_level: string;
  experience_details: string | null;
  status: 'pending' | 'approved' | 'rejected';
  admin_notes: string | null;
  reviewed_at: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  created_at: string;
};

export type Lesson = {
  id: string;
  course_id: string;
  title: string;
  summary: string;
  content: string;
  video_url: string | null;
  position: number;
  is_published: boolean;
};

export type Material = {
  id: string;
  course_id: string;
  lesson_id: string | null;
  title: string;
  file_path: string;
  file_name: string;
  file_size: number | null;
  created_at: string;
};

export type Quiz = {
  id: string;
  course_id: string;
  title: string;
  description: string;
  pass_mark: number;
  is_published: boolean;
};

export type QuizQuestion = { id: string; quiz_id: string; question: string; options: string[]; position: number };

export type QuizAttempt = {
  id: string;
  quiz_id: string;
  user_id: string;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  created_at: string;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  course_id: string | null;
  is_published: boolean;
  created_at: string;
};

export type Enquiry = {
  id: string;
  kind: 'contact' | 'consultancy';
  full_name: string;
  email: string;
  phone: string | null;
  organisation: string | null;
  service: string | null;
  subject: string | null;
  message: string;
  status: 'new' | 'in_progress' | 'closed';
  admin_notes: string | null;
  created_at: string;
};

export type Project = {
  id: string;
  title: string;
  category: 'Power BI' | 'Excel' | 'SQL' | 'Python';
  summary: string;
  tools: string[];
  highlights: string[];
  chart_style: 'bars' | 'line' | 'donut' | 'table';
  link_url: string | null;
  is_demo: boolean;
  is_published: boolean;
  sort_order: number;
};

export type SiteSettings = {
  contact: { email: string; phone: string; whatsapp: string; location: string; hours: string };
  social: { linkedin: string; facebook: string; instagram: string; x: string; youtube: string };
  hero: { headline: string; subtext: string };
  about: { intro: string; mission: string; vision: string };
  team: { name: string; role: string; bio: string }[];
  testimonials: { quote: string; name: string; role: string }[];
  intakes: string[];
  learning_methods: string[];
};

/** Shape returned by server actions that back forms */
export type FormState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
};
