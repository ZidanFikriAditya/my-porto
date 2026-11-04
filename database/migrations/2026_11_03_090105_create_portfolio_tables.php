<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('profile_settings', function (Blueprint $table) {
            $table->id();
            $table->string('name')->default('Matthew Edwards');
            $table->string('hero_big_text')->default('ED MATTHEW');
            $table->string('hero_tagline_en')->default('Freelance Designer & Developer');
            $table->string('hero_tagline_id')->nullable()->default('Desainer & Pengembang Freelance');
            $table->string('badge_text')->default('GU');
            $table->string('brand_title')->default('DESIGN BY MATTHEW');
            $table->string('avatar_url')->nullable()->default('/images/portrait-cutout.png');
            $table->string('about_heading_en')->default('Crafting digital experiences with precision & soul.');
            $table->string('about_heading_id')->nullable()->default('Menciptakan pengalaman digital dengan presisi & jiwa estetika.');
            $table->text('about_bio_en')->nullable();
            $table->text('about_bio_id')->nullable();
            $table->string('email')->default('matthew@designstudio.dev');
            $table->string('phone')->nullable()->default('+1 (555) 382-9014');
            $table->string('location')->default('San Francisco, CA & Remote');
            $table->string('status_badge_en')->default('Available for Projects');
            $table->string('status_badge_id')->nullable()->default('Tersedia untuk Proyek Baru');
            $table->string('resume_url')->nullable();
            $table->string('github_url')->nullable()->default('https://github.com');
            $table->string('linkedin_url')->nullable()->default('https://linkedin.com');
            $table->string('dribbble_url')->nullable()->default('https://dribbble.com');
            $table->string('twitter_url')->nullable()->default('https://x.com');
            $table->json('stats')->nullable();
            $table->timestamps();
        });

        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title_en');
            $table->string('title_id')->nullable();
            $table->string('slug')->unique();
            $table->string('category_en')->default('Web Application');
            $table->string('category_id')->nullable();
            $table->text('summary_en');
            $table->text('summary_id')->nullable();
            $table->text('description_en')->nullable();
            $table->text('description_id')->nullable();
            $table->string('client')->nullable();
            $table->string('year')->default('2025');
            $table->json('technologies')->nullable();
            $table->string('image_url')->nullable();
            $table->string('live_url')->nullable();
            $table->string('github_url')->nullable();
            $table->boolean('featured')->default(false);
            $table->integer('order')->default(0);
            $table->timestamps();
        });

        Schema::create('experiences', function (Blueprint $table) {
            $table->id();
            $table->string('company');
            $table->string('role_en');
            $table->string('role_id')->nullable();
            $table->string('employment_type_en')->default('Full-time');
            $table->string('employment_type_id')->nullable();
            $table->string('location')->nullable();
            $table->string('start_date');
            $table->string('end_date')->default('Present');
            $table->boolean('is_current')->default(false);
            $table->text('description_en');
            $table->text('description_id')->nullable();
            $table->json('technologies')->nullable();
            $table->integer('order')->default(0);
            $table->timestamps();
        });

        Schema::create('educations', function (Blueprint $table) {
            $table->id();
            $table->string('institution');
            $table->string('degree_en');
            $table->string('degree_id')->nullable();
            $table->string('field_of_study_en');
            $table->string('field_of_study_id')->nullable();
            $table->string('start_year');
            $table->string('end_year');
            $table->string('grade')->nullable();
            $table->text('description_en')->nullable();
            $table->text('description_id')->nullable();
            $table->integer('order')->default(0);
            $table->timestamps();
        });

        Schema::create('skills', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category_en')->default('Frontend');
            $table->string('category_id')->nullable();
            $table->integer('proficiency')->default(90);
            $table->string('icon')->nullable();
            $table->boolean('featured')->default(true);
            $table->integer('order')->default(0);
            $table->timestamps();
        });

        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('subject')->nullable();
            $table->string('service')->nullable();
            $table->string('budget')->nullable();
            $table->text('message');
            $table->boolean('is_read')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inquiries');
        Schema::dropIfExists('skills');
        Schema::dropIfExists('educations');
        Schema::dropIfExists('experiences');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('profile_settings');
    }
};
