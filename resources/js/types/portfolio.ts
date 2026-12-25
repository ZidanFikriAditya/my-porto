export type Locale = 'en' | 'id';

export interface ProfileSetting {
    id: number;
    name: string;
    hero_big_text: string;
    hero_tagline_en: string;
    hero_tagline_id?: string | null;
    badge_text: string;
    brand_title: string;
    logo_url?: string | null;
    avatar_url?: string | null;
    about_heading_en?: string | null;
    about_heading_id?: string | null;
    about_bio_en?: string | null;
    about_bio_id?: string | null;
    email: string;
    phone?: string | null;
    location: string;
    status_badge_en?: string | null;
    status_badge_id?: string | null;
    resume_url?: string | null;
    github_url?: string | null;
    linkedin_url?: string | null;
    dribbble_url?: string | null;
    twitter_url?: string | null;
    stats?: Array<{
        label_en: string;
        label_id?: string;
        value: string;
    }> | null;
    created_at?: string;
    updated_at?: string;
}

export interface Project {
    id: number;
    title_en: string;
    title_id?: string | null;
    slug: string;
    category_en: string;
    category_id?: string | null;
    summary_en: string;
    summary_id?: string | null;
    description_en?: string | null;
    description_id?: string | null;
    client?: string | null;
    year?: string | null;
    technologies?: string[] | null;
    image_url?: string | null;
    live_url?: string | null;
    github_url?: string | null;
    featured: boolean;
    order: number;
    invoice_number?: string | null;
    billing_client_name?: string | null;
    billing_emails?: string[] | string | null;
    billing_amount?: string | number | null;
    billing_items?: Array<{ description: string; quantity: number; unit_price: number }> | string | null;
    billing_payment_methods?: Array<{ id?: number; label?: string | null; bank_name: string; account_number: string; account_name: string }> | string | null;
    billing_currency?: string | null;
    billing_due_date?: string | null;
    billing_description?: string | null;
    billing_status?: 'draft' | 'sent' | 'paid' | null;
    billing_reminders?: number[] | string | null;
    billing_overdue_interval?: number | null;
    billing_reminder_time?: string | null;
    billing_paid_at?: string | null;
    billing_signature_name?: string | null;
    billing_signature_url?: string | null;
    created_at?: string;
    updated_at?: string;
}

export interface Experience {
    id: number;
    company: string;
    role_en: string;
    role_id?: string | null;
    employment_type_en: string;
    employment_type_id?: string | null;
    location?: string | null;
    start_date: string;
    end_date: string;
    is_current: boolean;
    description_en: string;
    description_id?: string | null;
    technologies?: string[] | null;
    order: number;
    created_at?: string;
    updated_at?: string;
}

export interface Education {
    id: number;
    institution: string;
    degree_en: string;
    degree_id?: string | null;
    field_of_study_en: string;
    field_of_study_id?: string | null;
    start_year: string;
    end_year: string;
    grade?: string | null;
    description_en?: string | null;
    description_id?: string | null;
    order: number;
    created_at?: string;
    updated_at?: string;
}

export interface Skill {
    id: number;
    name: string;
    category_en: string;
    category_id?: string | null;
    proficiency: number;
    icon?: string | null;
    featured: boolean;
    order: number;
    created_at?: string;
    updated_at?: string;
}

export interface Inquiry {
    id: number;
    name: string;
    email: string;
    subject?: string | null;
    service?: string | null;
    budget?: string | null;
    message: string;
    is_read: boolean;
    created_at: string;
    updated_at: string;
}

export interface SeoSetting {
    id: number;
    meta_title: string;
    meta_description?: string | null;
    meta_keywords?: string | null;
    author: string;
    canonical_url?: string | null;
    robots: string;
    og_title?: string | null;
    og_description?: string | null;
    og_image_url?: string | null;
    favicon_url?: string | null;
    twitter_card: string;
    twitter_handle?: string | null;
    google_site_verification?: string | null;
    google_analytics_id?: string | null;
    created_at?: string;
    updated_at?: string;
}
