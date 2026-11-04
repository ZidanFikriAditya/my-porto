<?php

namespace Database\Seeders;

use App\Models\Education;
use App\Models\Experience;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\SeoSetting;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PortfolioSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create or ensure default admin user
        User::firstOrCreate(
            ['email' => 'admin@zidev.dev'],
            [
                'name' => 'Zidan | ZIDEV',
                'password' => Hash::make('password123'),
                'email_verified_at' => now(),
            ]
        );

        // 2. Profile Settings
        ProfileSetting::truncate();
        ProfileSetting::create([
            'name' => 'Zidan | ZIDEV',
            'hero_big_text' => 'ZIDEV',
            'hero_tagline_en' => 'Full-Stack Developer & Creative Technologist',
            'hero_tagline_id' => 'Pengembang Full-Stack & Teknologi Kreatif',
            'badge_text' => 'ZI',
            'brand_title' => 'ZIDEV',
            'logo_url' => '/images/zidev-logo.png',
            'avatar_url' => '/images/user-portrait-cutout.png',
            'about_heading_en' => 'Building high-performance web applications & modern digital experiences.',
            'about_heading_id' => 'Membangun aplikasi web berkinerja tinggi & pengalaman digital modern.',
            'about_bio_en' => 'Founder of ZIDEV Website Development. Specialized in modern full-stack web engineering with Laravel, React, Inertia.js, and interactive GSAP animations. Passionate about translating complex visions into fluid, high-converting digital realities.',
            'about_bio_id' => 'Pendiri ZIDEV Website Development. Berspesialisasi dalam rekayasa web full-stack modern dengan Laravel, React, Inertia.js, dan animasi GSAP interaktif. Berdedikasi mengubah visi bisnis menjadi pengalaman digital yang berdaya saing tinggi.',
            'email' => 'contact@zidev.dev',
            'phone' => '+62 812-3456-7890',
            'location' => 'Indonesia & Worldwide',
            'status_badge_en' => 'Available for Projects & Collaboration',
            'status_badge_id' => 'Tersedia untuk Proyek & Kolaborasi',
            'resume_url' => '#',
            'github_url' => 'https://github.com',
            'linkedin_url' => 'https://linkedin.com',
            'dribbble_url' => 'https://dribbble.com',
            'twitter_url' => 'https://x.com',
            'stats' => [
                ['label_en' => 'Years Experience', 'label_id' => 'Tahun Pengalaman', 'value' => '6+'],
                ['label_en' => 'Completed Projects', 'label_id' => 'Proyek Selesai', 'value' => '48+'],
                ['label_en' => 'Happy Clients', 'label_id' => 'Klien Puas', 'value' => '35+'],
                ['label_en' => 'Client Satisfaction', 'label_id' => 'Kepuasan Klien', 'value' => '99%'],
            ],
        ]);

        // 2.1 SEO Settings
        SeoSetting::truncate();
        SeoSetting::create([
            'meta_title' => 'ZIDEV | Website Development & High-Performance Web Solutions',
            'meta_description' => 'Official portfolio of Zulfan (ZIDEV). Specialized in full-stack web engineering with Laravel, React, Inertia.js, and interactive GSAP animations.',
            'meta_keywords' => 'website development, full stack developer, laravel, react, inertiajs, gsap, motion, web design, frontend developer, backend developer, portfolio, indonesia',
            'author' => 'Zulfan | ZIDEV',
            'canonical_url' => 'http://localhost:8000',
            'robots' => 'index, follow',
            'og_title' => 'ZIDEV - Website Development & Modern Engineering',
            'og_description' => 'Crafting bespoke web applications, modern aesthetic design systems, and fluid web animations with Laravel & React.',
            'og_image_url' => '/images/og-preview.png',
            'favicon_url' => '/images/zidev-logo.png',
            'twitter_card' => 'summary_large_image',
            'twitter_handle' => '@zidev_dev',
        ]);

        // 3. Projects
        Project::truncate();
        $projects = [
            [
                'title_en' => 'Nexus Financial Cloud & Trading Terminal',
                'title_id' => 'Nexus Platform Cloud Keuangan & Terminal Trading',
                'slug' => 'nexus-financial-cloud',
                'category_en' => 'Fintech & Web Platform',
                'category_id' => 'Fintech & Platform Web',
                'summary_en' => 'Next-generation algorithmic wealth management dashboard with micro-interactions, real-time data streaming, and custom canvas charting.',
                'summary_id' => 'Dashboard manajemen aset algoritmik generasi baru dengan mikro-interaksi, streaming data real-time, dan charting interaktif berbasis canvas.',
                'description_en' => 'Designed and engineered a complete high-frequency financial portal for institutional traders. Built with Laravel backend APIs, Inertia React frontend, GSAP smooth timelines, and WebSocket data streams handling 10,000+ ticks/sec.',
                'description_id' => 'Merancang dan membangun portal finansial institusional berkecepatan tinggi. Dibangun menggunakan API Laravel, frontend Inertia React, timeline halus GSAP, dan streaming WebSocket dengan kapasitas 10.000+ ticks/detik.',
                'client' => 'Nexus Capital Global',
                'year' => '2025',
                'technologies' => ['Laravel', 'React', 'TypeScript', 'GSAP', 'Tailwind CSS', 'WebSockets'],
                'image_url' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
                'live_url' => 'https://example.com/nexus',
                'github_url' => 'https://github.com/example/nexus-cloud',
                'featured' => true,
                'order' => 1,
            ],
            [
                'title_en' => 'Aura Studio Minimalist E-Commerce Experience',
                'title_id' => 'Pengalaman E-Commerce Minimalis Aura Studio',
                'slug' => 'aura-studio-ecommerce',
                'category_en' => 'E-Commerce & Branding',
                'category_id' => 'E-Commerce & Branding',
                'summary_en' => 'Luxury Scandinavian furniture boutique with immersive 3D product previews, fluid page transitions, and effortless checkout.',
                'summary_id' => 'Butik furnitur mewah Skandinavia dengan preview produk 3D imersif, transisi halaman yang luwes, dan alur checkout yang mulus.',
                'description_en' => 'End-to-end design system, headless commerce storefront, and interactive lookbook powered by GSAP ScrollTrigger and three.js canvas depth shaders.',
                'description_id' => 'Desain sistem menyeluruh, storefront headless commerce, dan lookbook interaktif yang ditenagai oleh GSAP ScrollTrigger serta shader tiga dimensi three.js.',
                'client' => 'Aura Living Copenhagen',
                'year' => '2024',
                'technologies' => ['React', 'Inertia', 'Tailwind CSS', 'GSAP ScrollTrigger', 'Stripe'],
                'image_url' => 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
                'live_url' => 'https://example.com/aura',
                'github_url' => 'https://github.com/example/aura-living',
                'featured' => true,
                'order' => 2,
            ],
            [
                'title_en' => 'Vortex AI Collaborative Workspace',
                'title_id' => 'Ruang Kolaborasi Cerdas Vortex AI',
                'slug' => 'vortex-ai-workspace',
                'category_en' => 'SaaS & Artificial Intelligence',
                'category_id' => 'SaaS & Kecerdasan Buatan',
                'summary_en' => 'AI-native canvas workspace combining live markdown docs, node-based neural workflows, and intelligent semantic search.',
                'summary_id' => 'Ruang kerja berbasis kanvas AI menggabungkan dokumen langsung, alur kerja graf simpul saraf, dan pencarian semantik cerdas.',
                'description_en' => 'Crafted an intuitive dark-mode collaborative interface with custom spring-physics drag interactions, cursor multiplayer presence, and seamless LLM integration.',
                'description_id' => 'Merancang antarmuka kolaboratif dark-mode intuitif dengan interaksi drag berbasis fisika pegas, kehadiran kursor multiplayer, dan integrasi model bahasa besar (LLM).',
                'client' => 'Vortex Labs Inc.',
                'year' => '2024',
                'technologies' => ['Laravel 11', 'React 19', 'GSAP', 'Tailwind v4', 'Redis'],
                'image_url' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
                'live_url' => 'https://example.com/vortex',
                'github_url' => 'https://github.com/example/vortex-ai',
                'featured' => true,
                'order' => 3,
            ],
            [
                'title_en' => 'Komorebi Architectural Archive',
                'title_id' => 'Arsip Arsitektur Komorebi',
                'slug' => 'komorebi-architecture',
                'category_en' => 'Editorial & Spatial Design',
                'category_id' => 'Editorial & Desain Spasial',
                'summary_en' => 'Digital monograph celebrating brutalist and organic architecture with horizontal parallax timelines and ambient soundscapes.',
                'summary_id' => 'Monograf digital merayakan arsitektur brutalis dan organik dengan timeline paralaks horizontal dan tata suara ambien.',
                'description_en' => 'Awarded Site of the Day on Awwwards. Features custom WebGL displacement distortion on image hover, smooth inertia scrolling, and bilingual typography hierarchy.',
                'description_id' => 'Meraih Site of the Day di Awwwards. Menampilkan distorsi WebGL saat hover gambar, scroll inersia yang halus, dan hierarki tipografi multibahasa yang presisi.',
                'client' => 'Komorebi Design Collective Tokyo',
                'year' => '2023',
                'technologies' => ['Inertia.js', 'React', 'GSAP', 'Tailwind CSS', 'Laravel'],
                'image_url' => 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
                'live_url' => 'https://example.com/komorebi',
                'github_url' => null,
                'featured' => false,
                'order' => 4,
            ],
            [
                'title_en' => 'Pulse Health Mobile Companion & Telehealth',
                'title_id' => 'Aplikasi Pendamping Kesehatan Pulse & Telemedisin',
                'slug' => 'pulse-health-companion',
                'category_en' => 'Mobile & Health Tech',
                'category_id' => 'Aplikasi Mobile & Teknologi Kesehatan',
                'summary_en' => 'Biometric heart rate monitoring and synchronized patient consultation booking with automated reminder notifications.',
                'summary_id' => 'Pemantauan detak jantung biometrik dan reservasi konsultasi pasien tersinkronisasi dengan notifikasi pengingat otomatis.',
                'description_en' => 'Engineered HIPAA-compliant telehealth appointment system with real-time video streaming, encrypted records, and responsive mobile-first UI.',
                'description_id' => 'Membangun sistem janji temu telemedisin yang sesuai standar privasi HIPAA dengan streaming video real-time, rekam medis terenkripsi, dan tampilan antarmuka ramah perangkat mobile.',
                'client' => 'Pulse Medical Systems',
                'year' => '2023',
                'technologies' => ['React', 'Laravel', 'Tailwind CSS', 'WebRTC', 'MySQL'],
                'image_url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
                'live_url' => 'https://example.com/pulse',
                'github_url' => null,
                'featured' => false,
                'order' => 5,
            ],
        ];

        foreach ($projects as $project) {
            Project::create($project);
        }

        // 4. Experiences
        Experience::truncate();
        $experiences = [
            [
                'company' => 'Studio Kinetic Design & Tech',
                'role_en' => 'Principal Creative Developer & Design Lead',
                'role_id' => 'Lead Pengembang Kreatif & Desain',
                'employment_type_en' => 'Full-time / Lead',
                'employment_type_id' => 'Purna Waktu / Lead',
                'location' => 'San Francisco, CA (Hybrid)',
                'start_date' => '2022',
                'end_date' => 'Present',
                'is_current' => true,
                'description_en' => 'Directing interactive digital experiences, bespoke brand platforms, and high-performance frontend engineering for global tech and luxury clients. Spearheaded the adoption of GSAP animation pipelines and modern Inertia React architecture across 20+ delivered client sites.',
                'description_id' => 'Memimpin pengembangan pengalaman digital interaktif, platform merek eksklusif, dan rekayasa frontend berkinerja tinggi untuk klien teknologi dan luxury global. Memelopori adopsi pipeline animasi GSAP dan arsitektur modern Inertia React pada lebih dari 20 website klien.',
                'technologies' => ['React', 'Laravel', 'GSAP', 'TypeScript', 'Tailwind CSS', 'Figma'],
                'order' => 1,
            ],
            [
                'company' => 'Hyperion Software Lab',
                'role_en' => 'Senior Full-Stack Engineer',
                'role_id' => 'Senior Full-Stack Engineer',
                'employment_type_en' => 'Full-time',
                'employment_type_id' => 'Purna Waktu',
                'location' => 'New York, NY (Remote)',
                'start_date' => '2020',
                'end_date' => '2022',
                'is_current' => false,
                'description_en' => 'Architected scalable SaaS microservices handling millions of monthly events. Designed and implemented reusable design token systems in React, decreasing UI bug reports by 40% and cutting design-to-production turnaround by half.',
                'description_id' => 'Membangun arsitektur microservices SaaS berskala besar yang menangani jutaan event per bulan. Merancang dan mengimplementasikan sistem design token di React yang menurunkan laporan bug tampilan hingga 40%.',
                'technologies' => ['Laravel', 'Vue.js', 'React', 'Docker', 'PostgreSQL', 'Redis'],
                'order' => 2,
            ],
            [
                'company' => 'Monolith Digital Agency',
                'role_en' => 'Frontend UI/UX Specialist',
                'role_id' => 'Spesialis Frontend UI/UX',
                'employment_type_en' => 'Full-time',
                'employment_type_id' => 'Purna Waktu',
                'location' => 'Austin, TX',
                'start_date' => '2018',
                'end_date' => '2020',
                'is_current' => false,
                'description_en' => 'Built high-converting landing pages, interactive product configurators, and award-winning corporate web applications. Collaborated closely with art directors to translate motion graphics concepts into fluid 60fps web animations.',
                'description_id' => 'Membangun landing page berkonversi tinggi, konfigurator produk interaktif, dan aplikasi web perusahaan peraih penghargaan. Bekerja sama erat dengan art director dalam menerjemahkan motion graphics menjadi animasi web 60fps yang mulus.',
                'technologies' => ['JavaScript', 'CSS Animations', 'GSAP', 'PHP', 'WordPress', 'Figma'],
                'order' => 3,
            ],
            [
                'company' => 'Freelance Practice',
                'role_en' => 'Independent Designer & Consultant',
                'role_id' => 'Desainer Independen & Konsultan',
                'employment_type_en' => 'Contract / Freelance',
                'employment_type_id' => 'Kontrak / Freelance',
                'location' => 'Worldwide',
                'start_date' => '2017',
                'end_date' => 'Present',
                'is_current' => true,
                'description_en' => 'Partnering with startups, founders, and creative directors to craft bespoke brand identities, MVP launches, and high-impact web presence with international appeal.',
                'description_id' => 'Bekerja sama dengan startup, pendiri bisnis, dan direktur kreatif untuk menciptakan identitas merek unik, peluncuran MVP, dan website berdampak tinggi berstandar internasional.',
                'technologies' => ['Full-Stack Development', 'UI/UX Design', 'Branding', 'Consultancy'],
                'order' => 4,
            ],
        ];

        foreach ($experiences as $exp) {
            Experience::create($exp);
        }

        // 5. Education
        Education::truncate();
        $educations = [
            [
                'institution' => 'University of California, Berkeley',
                'degree_en' => 'Bachelor of Science in Computer Science',
                'degree_id' => 'Sarjana Sains Ilmu Komputer',
                'field_of_study_en' => 'Human-Computer Interaction & Software Engineering',
                'field_of_study_id' => 'Interaksi Manusia-Komputer & Rekayasa Perangkat Lunak',
                'start_year' => '2014',
                'end_year' => '2018',
                'grade' => 'GPA 3.89 / Dean\'s Honor List',
                'description_en' => 'Focused on interactive computer graphics, web systems architecture, cognitive ergonomics, and user experience design principles.',
                'description_id' => 'Fokus pada grafika komputer interaktif, arsitektur sistem web, ergonomi kognitif, dan prinsip desain pengalaman pengguna.',
                'order' => 1,
            ],
            [
                'institution' => 'Interaction Design Foundation (IxDF)',
                'degree_en' => 'Professional Certification in Design Systems & Motion',
                'degree_id' => 'Sertifikasi Profesional Design Systems & Motion',
                'field_of_study_en' => 'Advanced Micro-interactions & UI Architecture',
                'field_of_study_id' => 'Mikro-interaksi Lanjutan & Arsitektur UI',
                'start_year' => '2019',
                'end_year' => '2020',
                'grade' => 'Top 1% Distinction',
                'description_en' => 'In-depth mastery of spatial motion design, accessibility guidelines (WCAG 2.1 AA), and scalable multi-brand tokenized design systems.',
                'description_id' => 'Penguasaan mendalam tata gerak spasial, standar aksesibilitas web (WCAG 2.1 AA), dan sistem token desain multi-brand berskala besar.',
                'order' => 2,
            ],
        ];

        foreach ($educations as $edu) {
            Education::create($edu);
        }

        // 6. Skills
        Skill::truncate();
        $skills = [
            // Frontend
            ['name' => 'React & Next.js', 'category_en' => 'Frontend', 'category_id' => 'Frontend', 'proficiency' => 96, 'icon' => 'Code2', 'featured' => true, 'order' => 1],
            ['name' => 'GSAP & Motion Animation', 'category_en' => 'Frontend', 'category_id' => 'Frontend', 'proficiency' => 95, 'icon' => 'Sparkles', 'featured' => true, 'order' => 2],
            ['name' => 'TypeScript', 'category_en' => 'Frontend', 'category_id' => 'Frontend', 'proficiency' => 92, 'icon' => 'FileCode2', 'featured' => true, 'order' => 3],
            ['name' => 'Tailwind CSS & Styling', 'category_en' => 'Frontend', 'category_id' => 'Frontend', 'proficiency' => 98, 'icon' => 'Palette', 'featured' => true, 'order' => 4],
            ['name' => 'Inertia.js & SPA Architecture', 'category_en' => 'Frontend', 'category_id' => 'Frontend', 'proficiency' => 94, 'icon' => 'Layers', 'featured' => true, 'order' => 5],

            // Backend
            ['name' => 'Laravel & PHP 8.3+', 'category_en' => 'Backend', 'category_id' => 'Backend', 'proficiency' => 95, 'icon' => 'Server', 'featured' => true, 'order' => 6],
            ['name' => 'RESTful & GraphQL APIs', 'category_en' => 'Backend', 'category_id' => 'Backend', 'proficiency' => 90, 'icon' => 'Network', 'featured' => true, 'order' => 7],
            ['name' => 'PostgreSQL & MySQL', 'category_en' => 'Backend', 'category_id' => 'Backend', 'proficiency' => 88, 'icon' => 'Database', 'featured' => true, 'order' => 8],
            ['name' => 'Redis & Caching', 'category_en' => 'Backend', 'category_id' => 'Backend', 'proficiency' => 85, 'icon' => 'Cpu', 'featured' => false, 'order' => 9],

            // Design & Creative
            ['name' => 'Figma & Design Systems', 'category_en' => 'Design & Creative', 'category_id' => 'Desain & Kreatif', 'proficiency' => 94, 'icon' => 'Figma', 'featured' => true, 'order' => 10],
            ['name' => 'UI/UX Prototyping', 'category_en' => 'Design & Creative', 'category_id' => 'Desain & Kreatif', 'proficiency' => 92, 'icon' => 'Layout', 'featured' => true, 'order' => 11],
            ['name' => 'Micro-Interactions & Choreography', 'category_en' => 'Design & Creative', 'category_id' => 'Desain & Kreatif', 'proficiency' => 96, 'icon' => 'Wand2', 'featured' => true, 'order' => 12],

            // DevOps & Tools
            ['name' => 'Git & CI/CD Pipelines', 'category_en' => 'DevOps & Tools', 'category_id' => 'DevOps & Tools', 'proficiency' => 90, 'icon' => 'GitBranch', 'featured' => true, 'order' => 13],
            ['name' => 'Docker & Cloud Deployment', 'category_en' => 'DevOps & Tools', 'category_id' => 'DevOps & Tools', 'proficiency' => 84, 'icon' => 'Boxes', 'featured' => false, 'order' => 14],
        ];

        foreach ($skills as $skill) {
            Skill::create($skill);
        }
    }
}
