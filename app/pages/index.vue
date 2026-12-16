<template>
  <div class="relative min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
    <!-- Skip link -->
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-background"
    >
      Skip to content
    </a>

    <!-- Scroll progress -->
    <div class="fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent" aria-hidden="true">
      <div
        class="h-full bg-gradient-to-r from-primary via-accent to-secondary transition-[width] duration-150 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      ></div>
    </div>

    <!-- Ambient background -->
    <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div class="bg-grid absolute inset-0"></div>
      <div class="absolute -top-48 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]"></div>
      <div class="absolute right-[-12%] top-[32%] h-[420px] w-[420px] rounded-full bg-secondary/10 blur-[130px]"></div>
      <div class="absolute bottom-[4%] left-[-12%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-[130px]"></div>
    </div>

    <!-- Header -->
    <header
      class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      :class="scrolled ? 'border-b border-white/[0.07] bg-background/80 shadow-2xl shadow-black/20 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'"
    >
      <div class="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <a href="#home" class="group flex min-w-0 items-center gap-3" @click="closeMobileMenu">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary via-accent to-secondary font-display text-sm font-bold text-white shadow-lg shadow-primary/30 transition-transform duration-300 group-hover:scale-105">
            {{ initials }}
          </span>
          <span class="hidden truncate font-display text-base font-semibold tracking-tight text-white sm:block">
            {{ profile.name }}
          </span>
        </a>

        <nav
          class="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5 backdrop-blur-md md:flex"
          aria-label="Primary navigation"
        >
          <a
            v-for="link in navLinks"
            :key="link.id"
            :href="`#${link.id}`"
            class="rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200"
            :class="activeSection === link.id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'"
          >
            {{ link.label }}
          </a>
        </nav>

        <div class="flex items-center gap-2">
          <a
            href="#contact"
            class="hidden items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-background transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(255,255,255,0.45)] sm:inline-flex"
          >
            Let's talk
            <LucideArrowUpRight class="h-4 w-4" />
          </a>
          <button
            type="button"
            class="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/10 md:hidden"
            :aria-expanded="mobileMenuOpen"
            aria-controls="mobile-menu"
            :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <LucideX v-if="mobileMenuOpen" class="h-5 w-5" />
            <LucideMenu v-else class="h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <Transition name="menu">
        <div
          v-if="mobileMenuOpen"
          id="mobile-menu"
          class="border-t border-white/[0.07] bg-background/95 backdrop-blur-xl md:hidden"
        >
          <nav class="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-5" aria-label="Mobile navigation">
            <a
              v-for="link in navLinks"
              :key="link.id"
              :href="`#${link.id}`"
              class="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors"
              :class="activeSection === link.id ? 'bg-white/[0.06] text-white' : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'"
              @click="closeMobileMenu"
            >
              {{ link.label }}
              <LucideArrowUpRight class="h-4 w-4 text-slate-500" />
            </a>
            <a
              href="#contact"
              class="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-background"
              @click="closeMobileMenu"
            >
              Let's talk
              <LucideMail class="h-4 w-4" />
            </a>
          </nav>
        </div>
      </Transition>
    </header>

    <main id="main" class="relative z-10">
      <!-- HERO -->
      <section id="home" class="relative flex min-h-screen items-center pb-24 pt-32 lg:pb-28">
        <div class="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <!-- Left -->
          <div class="reveal">
            <div class="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md sm:text-sm">
              <span class="relative flex h-2 w-2">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"></span>
                <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
              </span>
              Available for new opportunities
            </div>

            <p class="mt-7 font-mono text-xs font-medium uppercase tracking-[0.28em] text-secondary sm:text-sm">
              Full-Stack Web Developer
            </p>

            <h1 class="mt-4 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-white">
              Hi, I'm <br class="hidden sm:block" />
              <span class="text-gradient">{{ profile.name }}</span>
            </h1>

            <p class="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {{ profile.bio }}
            </p>

            <div class="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                class="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary via-accent to-secondary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(139,92,246,0.75)] sm:text-[15px]"
              >
                View my work
                <LucideArrowRight class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                class="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] sm:text-[15px]"
              >
                Get in touch
                <LucideMail class="h-4 w-4 text-secondary" />
              </a>
            </div>

            <div class="mt-10 flex items-center gap-3">
              <span class="mr-1 hidden font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 sm:block">Find me on</span>
              <a
                v-if="profile.github"
                :href="profile.github"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                class="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:text-white"
              >
                <Icon name="lucide:github" class="h-[18px] w-[18px]" />
              </a>
              <a
                v-if="profile.linkedin"
                :href="profile.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                class="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:text-sky-300"
              >
                <Icon name="lucide:linkedin" class="h-[18px] w-[18px]" />
              </a>
              <a
                v-if="profile.instagram"
                :href="profile.instagram"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                class="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:text-accent"
              >
                <Icon name="lucide:instagram" class="h-[18px] w-[18px]" />
              </a>
              <a
                v-if="profile.whatsapp"
                :href="`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                class="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:text-emerald-300"
              >
                <Icon name="mdi:whatsapp" class="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <!-- Right visual -->
          <div class="reveal reveal-delay-200 relative mx-auto w-full max-w-[380px] pb-10 lg:pb-0">
            <div class="absolute -inset-6 rounded-[2.75rem] bg-gradient-to-tr from-primary/25 via-accent/10 to-secondary/20 blur-3xl" aria-hidden="true"></div>

            <div class="relative rounded-[2rem] border border-white/10 bg-surface/80 p-2.5 shadow-2xl shadow-black/50 backdrop-blur-xl">
              <div class="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-gradient-to-br from-primary/30 via-surface to-secondary/20">
                <img
                  v-if="profile.photo_url"
                  :src="profile.photo_url"
                  :alt="`Portrait of ${profile.name}`"
                  class="h-full w-full object-cover object-top"
                  loading="eager"
                />
                <div v-else class="absolute inset-0 grid place-items-center">
                  <span class="font-display text-7xl font-bold text-white/90">{{ initials }}</span>
                </div>
                <div class="absolute inset-0 bg-gradient-to-t from-background via-background/15 to-transparent"></div>

                <div class="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-background/70 px-4 py-3 backdrop-blur-xl">
                  <div class="min-w-0">
                    <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-secondary">Full-Stack Developer</p>
                    <p class="mt-0.5 truncate text-sm font-semibold text-white">{{ profile.name }}</p>
                  </div>
                  <span class="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"></span>
                    <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                  </span>
                </div>
              </div>
            </div>

            <!-- Floating stat: years -->
            <div class="absolute -left-5 top-10 hidden animate-float items-center gap-3 rounded-2xl border border-white/10 bg-surface/90 px-4 py-3 shadow-xl shadow-black/40 backdrop-blur-xl sm:flex">
              <div class="grid h-9 w-9 place-items-center rounded-xl bg-primary/20 text-violet-300">
                <LucideBriefcase class="h-4 w-4" />
              </div>
              <div>
                <p class="font-display text-lg font-bold leading-none text-white">{{ profile.years_experience }}+</p>
                <p class="mt-1 text-[11px] text-slate-400">Years experience</p>
              </div>
            </div>

            <!-- Floating stat: projects -->
            <div class="absolute -right-4 bottom-32 hidden animate-float-delayed items-center gap-3 rounded-2xl border border-white/10 bg-surface/90 px-4 py-3 shadow-xl shadow-black/40 backdrop-blur-xl sm:flex">
              <div class="grid h-9 w-9 place-items-center rounded-xl bg-secondary/15 text-secondary">
                <LucideLayers class="h-4 w-4" />
              </div>
              <div>
                <p class="font-display text-lg font-bold leading-none text-white">{{ profile.projects_completed }}+</p>
                <p class="mt-1 text-[11px] text-slate-400">Projects done</p>
              </div>
            </div>

            <!-- Code chip -->
            <div class="absolute -bottom-6 left-1/2 hidden w-[92%] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0a0817]/95 px-4 py-3 font-mono text-[11px] shadow-2xl shadow-black/60 backdrop-blur-xl md:block">
              <div class="mb-2 flex items-center gap-1.5">
                <span class="h-2 w-2 rounded-full bg-red-400/80"></span>
                <span class="h-2 w-2 rounded-full bg-amber-400/80"></span>
                <span class="h-2 w-2 rounded-full bg-emerald-400/80"></span>
                <span class="ml-2 text-[10px] text-slate-500">kevin.ts</span>
              </div>
              <p class="whitespace-nowrap text-slate-300">
                <span class="text-accent">const</span> stack = [<span class="text-secondary">'Laravel'</span>,<span class="text-secondary">'PHP'</span>,<span class="text-secondary">'Vue'</span>,<span class="text-secondary">'Flutter'</span>]
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Skill ticker -->
      <div
        v-if="skillNames.length"
        class="marquee-mask relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-5"
        aria-hidden="true"
      >
        <div class="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <div v-for="copy in 2" :key="copy" class="flex shrink-0 items-center gap-10 pr-10">
            <span
              v-for="(name, i) in skillNames"
              :key="`${copy}-${i}`"
              class="flex shrink-0 items-center gap-10 font-display text-lg font-semibold tracking-tight text-slate-500"
            >
              {{ name }}
              <LucideSparkles class="h-3.5 w-3.5 shrink-0 text-primary/70" />
            </span>
          </div>
        </div>
      </div>

      <!-- ABOUT -->
      <section id="about" class="scroll-mt-20 py-24 md:py-32">
        <div class="mx-auto max-w-6xl px-6 md:px-10">
          <div class="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div class="reveal">
              <p class="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.25em] text-secondary">
                <span class="h-px w-8 bg-gradient-to-r from-primary to-secondary" aria-hidden="true"></span>
                01 — About me
              </p>
              <h2 class="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
                Engineering ideas into <span class="text-gradient">real products.</span>
              </h2>
              <p class="mt-5 max-w-md text-base leading-relaxed text-slate-400">
                I care about clean code, thoughtful interfaces, and software that solves real problems.
              </p>

              <div class="mt-10 grid grid-cols-2 gap-4">
                <div class="rounded-2xl border border-white/[0.08] bg-surface/60 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-primary/35">
                  <p class="font-display text-4xl font-bold leading-none text-gradient">
                    {{ profile.years_experience }}<span class="text-2xl">+</span>
                  </p>
                  <p class="mt-3 text-sm font-medium text-slate-300">Years of experience</p>
                  <p class="mt-1 text-xs text-slate-500">Building web applications</p>
                </div>
                <div class="rounded-2xl border border-white/[0.08] bg-surface/60 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-secondary/35">
                  <p class="font-display text-4xl font-bold leading-none text-gradient">
                    {{ profile.projects_completed }}<span class="text-2xl">+</span>
                  </p>
                  <p class="mt-3 text-sm font-medium text-slate-300">Projects completed</p>
                  <p class="mt-1 text-xs text-slate-500">From idea to delivery</p>
                </div>
              </div>
            </div>

            <div class="reveal reveal-delay-100">
              <div class="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface/60 p-7 backdrop-blur-xl sm:p-9 md:p-10">
                <div class="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/15 blur-[90px]" aria-hidden="true"></div>
                <LucideUser class="mb-6 h-6 w-6 text-primary" aria-hidden="true" />
                <p class="relative whitespace-pre-line text-[15px] leading-[1.85] text-slate-300 sm:text-base">
                  {{ profile.description }}
                </p>

                <div v-if="profile.github || profile.linkedin || profile.whatsapp || profile.email" class="relative mt-8 flex flex-wrap gap-3 border-t border-white/[0.07] pt-7">
                  <a
                    v-if="profile.github"
                    :href="profile.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.07]"
                  >
                    <Icon name="lucide:github" class="h-4 w-4" /> GitHub
                  </a>
                  <a
                    v-if="profile.linkedin"
                    :href="profile.linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-200"
                  >
                    <Icon name="lucide:linkedin" class="h-4 w-4" /> LinkedIn
                  </a>
                  <a
                    v-if="profile.whatsapp"
                    :href="`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-200"
                  >
                    <Icon name="mdi:whatsapp" class="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SKILLS -->
      <section id="skills" class="scroll-mt-20 py-24 md:py-28">
        <div class="mx-auto max-w-6xl px-6 md:px-10">
          <div class="reveal">
            <SectionHeading
              eyebrow="02 — Toolkit"
              title="Skills &"
              highlight="technologies."
              description="The tools and disciplines I use every day to design, build, and ship reliable software."
            />
          </div>

          <div v-if="skills?.length" class="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article
              v-for="skill in skills"
              :key="skill.id"
              class="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/50 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-surface/80 hover:shadow-[0_22px_45px_-22px_rgba(139,92,246,0.55)]"
            >
              <div class="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true"></div>
              <div class="relative mb-5 grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-secondary transition duration-300 group-hover:scale-110 group-hover:border-secondary/40 group-hover:bg-secondary/10">
                <Icon v-if="skill.icon && skill.icon.includes(':')" :name="skill.icon" class="h-6 w-6" />
                <LucideCode v-else-if="skill.icon === 'braces'" class="h-6 w-6" />
                <LucideServer v-else-if="skill.icon === 'server'" class="h-6 w-6" />
                <LucideDatabase v-else-if="skill.icon === 'database'" class="h-6 w-6" />
                <LucideSmartphone v-else-if="skill.icon === 'smartphone'" class="h-6 w-6" />
                <LucideZap v-else-if="skill.icon === 'zap'" class="h-6 w-6" />
                <LucideLayers v-else-if="skill.icon === 'layers'" class="h-6 w-6" />
                <LucideBox v-else class="h-6 w-6" />
              </div>
              <h3 class="relative font-display text-lg font-semibold tracking-tight text-white">{{ skill.name }}</h3>
              <p v-if="skill.description" class="relative mt-2 text-sm leading-relaxed text-slate-400">{{ skill.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- EXPERIENCE -->
      <section id="experience" class="scroll-mt-20 py-24 md:py-28">
        <div class="mx-auto max-w-6xl px-6 md:px-10">
          <div class="reveal">
            <SectionHeading
              eyebrow="03 — Career"
              title="Where I've"
              highlight="made an impact."
              description="Hands-on experience delivering internal systems, client platforms, and real-time applications."
            />
          </div>

          <div v-if="groupedExperiences.length" class="space-y-6">
            <article
              v-for="(group, groupIndex) in groupedExperiences"
              :key="groupIndex"
              class="reveal group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-surface/50 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-white/[0.15] sm:p-8 md:p-10"
            >
              <div class="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-secondary/10 opacity-0 blur-[90px] transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true"></div>

              <div class="relative flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                  <div class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-secondary/25 bg-secondary/10 text-secondary">
                    <LucideBuilding2 class="h-5 w-5" />
                  </div>
                  <h3 class="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{{ group.company }}</h3>
                </div>
                <span class="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {{ group.roles.length }} {{ group.roles.length > 1 ? 'roles' : 'role' }}
                </span>
              </div>

              <div class="relative mt-8 ml-3 space-y-9 border-l border-white/10 pl-7 sm:ml-4 sm:pl-9">
                <div v-for="role in group.roles" :key="role.id" class="relative">
                  <span class="absolute -left-[35px] top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-primary bg-background sm:-left-[43px]" aria-hidden="true">
                    <span class="h-1.5 w-1.5 rounded-full bg-primary"></span>
                  </span>

                  <div class="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <h4 class="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">{{ role.role }}</h4>
                    <span class="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-violet-200">
                      <LucideCalendar class="h-3.5 w-3.5" />
                      {{ role.period }}
                    </span>
                  </div>

                  <ul v-if="role.description?.length" class="mt-4 space-y-3">
                    <li
                      v-for="(item, i) in role.description"
                      :key="i"
                      class="flex items-start gap-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]"
                    >
                      <span class="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary/80" aria-hidden="true"></span>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- PROJECTS -->
      <section id="projects" class="scroll-mt-20 py-24 md:py-28">
        <div class="mx-auto max-w-6xl px-6 md:px-10">
          <div class="reveal">
            <SectionHeading
              eyebrow="04 — Portfolio"
              title="Selected"
              highlight="projects."
              description="A selection of things I've designed and built — from small experiments to production systems."
            />
          </div>

          <div v-if="projects?.length" class="reveal grid gap-6 md:grid-cols-2">
            <article
              v-for="(project, index) in projects"
              :key="project.id"
              class="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-surface/50 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_30px_60px_-30px_rgba(139,92,246,0.55)]"
            >
              <div
                class="relative aspect-[16/10] overflow-hidden bg-gradient-to-br"
                :class="projectGradients[index % projectGradients.length]"
              >
                <img
                  v-if="project.image_url"
                  :src="project.image_url"
                  :alt="`${project.title} preview`"
                  class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <template v-else>
                  <div class="bg-grid absolute inset-0 opacity-40" aria-hidden="true"></div>
                  <div class="absolute inset-0 grid place-items-center">
                    <LucideCode class="h-14 w-14 text-white/15" aria-hidden="true" />
                  </div>
                  <span class="absolute right-5 top-3 font-display text-6xl font-bold text-white/[0.08]" aria-hidden="true">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                </template>
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" aria-hidden="true"></div>

                <button
                  v-if="project.image_url"
                  type="button"
                  class="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-background/70 text-white opacity-0 backdrop-blur-md transition duration-300 hover:bg-primary focus-visible:opacity-100 group-hover:opacity-100"
                  :aria-label="`Enlarge ${project.title} image`"
                  @click="openLightbox(project.image_url)"
                >
                  <LucideMaximize2 class="h-4 w-4" />
                </button>

                <span class="absolute left-5 top-5 rounded-full border border-white/15 bg-background/60 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-200 backdrop-blur-md">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
              </div>

              <div class="flex flex-1 flex-col p-6 sm:p-7">
                <h3 class="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{{ project.title }}</h3>
                <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-400 sm:text-[15px]">{{ project.description }}</p>

                <div v-if="project.tech_stack?.length" class="mt-6 flex flex-wrap gap-2">
                  <span
                    v-for="tech in project.tech_stack"
                    :key="tech"
                    class="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                  >
                    {{ tech }}
                  </span>
                </div>

                <div v-if="project.live_url || project.github_url" class="mt-7 flex flex-wrap gap-3">
                  <a
                    v-if="project.live_url"
                    :href="project.live_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary via-accent to-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition duration-300 hover:opacity-90"
                  >
                    Live demo
                    <LucideExternalLink class="h-4 w-4" />
                  </a>
                  <a
                    v-if="project.github_url"
                    :href="project.github_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-4 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  >
                    <Icon name="lucide:github" class="h-4 w-4" />
                    Source code
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- EDUCATION -->
      <section id="education" class="scroll-mt-20 py-24 md:py-28">
        <div class="mx-auto max-w-6xl px-6 md:px-10">
          <div class="reveal">
            <SectionHeading
              eyebrow="05 — Education"
              title="Academic"
              highlight="background."
              description="A strong foundation in computer science and software engineering."
            />
          </div>

          <div v-if="sortedEducations.length" class="space-y-5">
            <article
              v-for="edu in sortedEducations"
              :key="edu.id"
              class="reveal group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-surface/50 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-primary/30 sm:p-8 md:p-9"
            >
              <div class="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/10 opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true"></div>
              <div class="relative flex flex-col gap-5 sm:flex-row sm:gap-6">
                <div class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                  <LucideGraduationCap class="h-6 w-6" />
                </div>
                <div class="flex-1">
                  <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 class="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{{ edu.institution }}</h3>
                      <p class="mt-1 text-[15px] font-medium text-violet-200">{{ edu.degree }}</p>
                    </div>
                    <div class="flex flex-wrap gap-2">
                      <span class="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-300">
                        <LucideCalendar class="h-3.5 w-3.5" />
                        {{ edu.period }}
                      </span>
                      <span v-if="edu.gpa" class="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                        GPA {{ edu.gpa }}
                      </span>
                    </div>
                  </div>
                  <p v-if="edu.description" class="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                    {{ edu.description }}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section id="contact" class="scroll-mt-20 py-20 md:py-28">
        <div class="mx-auto max-w-6xl px-6 md:px-10">
          <div class="reveal relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-primary/20 via-surface to-secondary/15 px-6 py-14 text-center sm:rounded-[2.5rem] sm:px-10 md:px-16 md:py-20">
            <div class="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true"></div>
            <div class="pointer-events-none absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/30 blur-[110px]" aria-hidden="true"></div>
            <div class="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-secondary/20 blur-[100px]" aria-hidden="true"></div>

            <div class="relative mx-auto max-w-2xl">
              <p class="font-mono text-xs font-medium uppercase tracking-[0.25em] text-secondary">06 — Contact</p>
              <h2 class="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                Let's build something <span class="text-gradient">great together.</span>
              </h2>
              <p class="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
                I'm open for freelance projects and full-time opportunities. Have an idea in mind? Send a message and let's talk.
              </p>

              <div class="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  v-if="profile.email"
                  :href="`mailto:${profile.email}`"
                  class="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-background transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_-10px_rgba(255,255,255,0.4)] sm:w-auto"
                >
                  <LucideMail class="h-4 w-4" />
                  Say hello
                  <LucideArrowRight class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  v-if="profile.whatsapp"
                  :href="`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.09] sm:w-auto"
                >
                  <Icon name="mdi:whatsapp" class="h-4 w-4 text-emerald-300" />
                  Chat on WhatsApp
                </a>
              </div>

              <p v-if="profile.email" class="mt-6 font-mono text-xs text-slate-400">
                {{ profile.email }}
              </p>

              <div v-if="profile.linkedin || profile.github || profile.instagram || profile.whatsapp" class="mt-8 flex items-center justify-center gap-3">
                <a
                  v-if="profile.linkedin"
                  :href="profile.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  class="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:text-sky-300"
                >
                  <Icon name="lucide:linkedin" class="h-5 w-5" />
                </a>
                <a
                  v-if="profile.github"
                  :href="profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  class="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:text-white"
                >
                  <Icon name="lucide:github" class="h-5 w-5" />
                </a>
                <a
                  v-if="profile.instagram"
                  :href="profile.instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profile"
                  class="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:text-accent"
                >
                  <Icon name="lucide:instagram" class="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
    <footer class="relative z-10 border-t border-white/[0.07]">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row md:px-10">
        <div class="flex items-center gap-3">
          <span class="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary via-accent to-secondary font-display text-[11px] font-bold text-white">
            {{ initials }}
          </span>
          <p class="text-sm text-slate-500">
            © {{ year }} <span class="text-slate-300">{{ profile.name }}</span>. All rights reserved.
          </p>
        </div>
        <nav class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400" aria-label="Footer navigation">
          <a v-for="link in navLinks" :key="link.id" :href="`#${link.id}`" class="transition-colors hover:text-white">
            {{ link.label }}
          </a>
          <a href="#contact" class="transition-colors hover:text-white">Contact</a>
        </nav>
      </div>
    </footer>

    <!-- Back to top -->
    <Transition name="fade">
      <a
        v-if="showTop"
        href="#home"
        aria-label="Back to top"
        class="fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-surface/90 text-white shadow-xl shadow-black/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-secondary"
      >
        <LucideArrowUp class="h-5 w-5" />
      </a>
    </Transition>

    <!-- Lightbox -->
    <ClientOnly>
      <Teleport to="body">
        <Transition name="fade">
          <div
            v-if="lightboxImage"
            class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Project image preview"
            @click="closeLightbox"
          >
            <button
              type="button"
              class="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Close image preview"
              @click="closeLightbox"
            >
              <LucideX class="h-5 w-5" />
            </button>
            <img
              :src="lightboxImage"
              alt="Project preview"
              class="max-h-[88vh] max-w-full rounded-2xl object-contain shadow-2xl"
              @click.stop
            />
          </div>
        </Transition>
      </Teleport>
    </ClientOnly>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient()

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
]

const projectGradients = [
  'from-violet-600/40 via-surface to-indigo-900/40',
  'from-cyan-500/30 via-surface to-blue-900/40',
  'from-fuchsia-600/35 via-surface to-purple-900/40',
  'from-amber-500/25 via-surface to-rose-900/40',
  'from-emerald-500/25 via-surface to-teal-900/40',
  'from-sky-500/30 via-surface to-violet-900/40',
]

const { data: profileData } = await useAsyncData('profile', async () => {
  const { data } = await supabase.from('profile').select('*').single()
  return data
})
const profile = computed(() => (profileData.value?.name ? profileData.value : fallbackProfile))

const { data: experiencesData } = await useAsyncData('experiences', async () => {
  const { data } = await supabase.from('experiences').select('*').order('id', { ascending: true })
  return data
})
const experiences = computed(() => (experiencesData.value?.length ? experiencesData.value : fallbackExperiences))

const { data: skillsData } = await useAsyncData('skills', async () => {
  const { data } = await supabase.from('skills').select('*').order('id', { ascending: true })
  return data
})
const skills = computed(() => (skillsData.value?.length ? skillsData.value : fallbackSkills))

const { data: educationsData } = await useAsyncData('educations', async () => {
  const { data } = await supabase.from('education').select('*')
  return data
})
const educations = computed(() => (educationsData.value?.length ? educationsData.value : fallbackEducation))

const { data: projectsData } = await useAsyncData('projects', async () => {
  const { data } = await supabase.from('projects').select('*').order('id', { ascending: true })
  return data
})
const projects = computed(() => (projectsData.value?.length ? projectsData.value : fallbackProjects))

const initials = computed(() => {
  const parts = (profile.value?.name || '').trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return 'MK'
  return parts.slice(0, 2).map((part) => part[0].toUpperCase()).join('')
})

const skillNames = computed(() => (skills.value || []).map((skill) => skill.name).filter(Boolean))

const sortedEducations = computed(() => {
  if (!educations.value) return []
  return [...educations.value].sort((a, b) => {
    // Extract years from the period string and get the maximum year (usually the end year)
    const getYear = (str) => {
      const match = (str || '').match(/\d{4}/g)
      return match ? Math.max(...match.map(Number)) : 0
    }
    return getYear(b.period) - getYear(a.period)
  })
})

const groupedExperiences = computed(() => {
  if (!experiences.value) return []

  // Reverse to show newest experiences first (assuming higher ID = newer)
  const sortedExps = [...experiences.value].reverse()

  const groups = []
  const groupMap = new Map()

  sortedExps.forEach((exp) => {
    if (groupMap.has(exp.company)) {
      groupMap.get(exp.company).roles.push(exp)
    } else {
      const newGroup = {
        company: exp.company,
        roles: [exp],
      }
      groupMap.set(exp.company, newGroup)
      groups.push(newGroup)
    }
  })

  return groups
})

const year = new Date().getFullYear()

useSeoMeta({
  title: computed(() => `${profile.value?.name || 'Portfolio'} — Full-Stack Web Developer`),
  description: computed(() => profile.value?.bio || 'Portfolio of a full-stack web developer.'),
})

// UI state
const activeSection = ref('home')
const scrolled = ref(false)
const showTop = ref(false)
const scrollProgress = ref(0)
const mobileMenuOpen = ref(false)
const lightboxImage = ref(null)

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const openLightbox = (url) => {
  if (url) lightboxImage.value = url
}
const closeLightbox = () => {
  lightboxImage.value = null
}

let revealObserver = null
let sectionObserver = null
let ticking = false

const onScroll = () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const scrollY = window.scrollY
    scrolled.value = scrollY > 24
    showTop.value = scrollY > 640
    const max = document.documentElement.scrollHeight - window.innerHeight
    scrollProgress.value = max > 0 ? Math.min(100, (scrollY / max) * 100) : 0
    ticking = false
  })
}

const onKeydown = (event) => {
  if (event.key !== 'Escape') return
  if (lightboxImage.value) closeLightbox()
  if (mobileMenuOpen.value) mobileMenuOpen.value = false
}

let previousOverflow = ''

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)

  // Scroll reveal
  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  )
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))

  // Scroll spy
  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      })
    },
    { root: null, rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  )
  ;['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'].forEach((id) => {
    const el = document.getElementById(id)
    if (el) sectionObserver.observe(el)
  })

  // Lock body scroll while the mobile menu or lightbox is open
  watch([mobileMenuOpen, lightboxImage], ([menu, lightbox]) => {
    if (menu || lightbox) {
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = previousOverflow
    }
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  revealObserver?.disconnect()
  sectionObserver?.disconnect()
  document.body.style.overflow = ''
})
</script>

<style>
.text-gradient {
  background: linear-gradient(90deg, #a78bfa 0%, #f0abfc 50%, #67e8f9 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.bg-grid {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse 70% 55% at 50% 0%, #000 35%, transparent 100%);
  mask-image: radial-gradient(ellipse 70% 55% at 50% 0%, #000 35%, transparent 100%);
}

.marquee-mask {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
}

/* Scroll reveal animations */
.reveal {
  opacity: 0;
  transform: translateY(26px);
  transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.reveal-delay-100 { transition-delay: 100ms; }
.reveal-delay-200 { transition-delay: 200ms; }

/* Mobile menu + fade transitions */
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.22s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
