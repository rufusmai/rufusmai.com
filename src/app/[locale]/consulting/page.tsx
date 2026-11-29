import {
  CheckIcon,
  CloudIcon,
  CompassIcon,
  DatabaseIcon,
  LayersIcon,
  type LucideIcon,
  PenToolIcon,
  SparklesIcon,
} from 'lucide-react';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { MoreProjects } from '@/components/consulting/MoreProjects';
import { ProcessSteps } from '@/components/consulting/ProcessSteps';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { ProjectLinks } from '@/components/projects/ProjectLinks';
import { ProjectLogo } from '@/components/projects/ProjectLogo';
import { ProjectPreview } from '@/components/projects/ProjectPreview';
import { ProjectTags } from '@/components/projects/ProjectTags';
import { CtaBand } from '@/components/site/CtaBand';
import { Logo } from '@/components/site/Logo';
import { Chip, Section, SectionHeader } from '@/components/site/Section';
import { profile } from '@/content/profile';
import {
  clientOf,
  getExtraProjects,
  getProjectsByBrand,
  yearsOf,
} from '@/content/projects';
import type { Project } from '@/content/types';
import type { LocaleParams } from '@/i18n/request';
import type { Locale } from '@/i18n/routing';
import { getPageMetadata } from '@/lib/metadata';
import { cn } from '@/lib/utils';

export const dynamic = 'force-static';

const SKILLS = [
  { key: 'fullstack', icon: LayersIcon },
  { key: 'architecture', icon: DatabaseIcon },
  { key: 'cloud', icon: CloudIcon },
  { key: 'lead', icon: CompassIcon },
  { key: 'design', icon: PenToolIcon },
  { key: 'ai', icon: SparklesIcon },
] as const satisfies readonly { key: string; icon: LucideIcon }[];

const PRINCIPLES = ['lasting', 'independent', 'preview', 'evolve'] as const;

// Grouped, each group roughly from the most used to the least
const STACK = [
  {
    key: 'frontend',
    tools: [
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'shadcn/ui',
      'Motion',
      'next-intl',
      'MDX',
      'Vue.js',
    ],
  },
  {
    key: 'backend',
    tools: [
      'Node.js',
      'Python',
      'PostgreSQL',
      'Drizzle',
      'Payload CMS',
      'Better Auth',
      'Firebase',
      'Algolia',
      'Laravel',
      'MySQL',
      'MongoDB',
      'Java',
    ],
  },
  {
    key: 'cloud',
    tools: [
      'AWS',
      'Vercel',
      'Docker',
      'GitHub Actions',
      'Google Cloud',
      'Laravel Vapor',
      'Sentry',
      'GitLab CI',
    ],
  },
  {
    key: 'ai',
    tools: ['Claude', 'Claude Code', 'OpenAI API'],
  },
] as const satisfies readonly { key: string; tools: readonly string[] }[];

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'consulting.meta' });

  return getPageMetadata({
    href: '/consulting',
    locale,
    title: t('title'),
    description: t('description'),
    absoluteTitle: true,
  });
}

/** A portfolio of the client work, not a sales page: Rufus takes no new clients. */
export default function ConsultingPage({ params }: LocaleParams) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations('consulting');
  const tCommon = useTranslations('common');
  const featured = getProjectsByBrand('consulting');
  const extras = getExtraProjects('consulting');

  return (
    <>
      <section className="relative isolate overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_85%_20%,color-mix(in_oklab,var(--brand-wing)_16%,transparent),transparent_70%)]"
        />
        <Logo
          variant="icon"
          aria-hidden="true"
          className="pointer-events-none absolute top-28 -right-16 -z-10 hidden size-96 rotate-12 opacity-[0.07] lg:block"
        />
        <div className="container">
          <Reveal>
            <SectionHeader
              as="h1"
              eyebrow={t('hero.eyebrow')}
              title={t('hero.title')}
              titleLower={t('hero.titleLower')}
              lead={t('hero.lead', { since: profile.freelanceSince })}
              className="max-w-4xl"
            />
          </Reveal>
        </div>
      </section>

      <Section id="work" className="scroll-mt-16 pt-0 sm:pt-0">
        <SectionHeader
          eyebrow={t('work.eyebrow')}
          title={t('work.title')}
          lead={t('work.lead')}
        />
        <div className="mt-12 flex flex-col gap-16 lg:gap-24">
          {featured.map((project, index) => (
            <ProjectRow
              key={project.slug}
              project={project}
              index={index}
              locale={locale}
            />
          ))}
        </div>
        {extras.length > 0 && (
          <MoreProjects
            show={t('work.more.show')}
            hide={t('work.more.hide')}
            className="mt-12 lg:mt-16"
          >
            {extras.map((project, index) => (
              <ProjectRow
                key={project.slug}
                project={project}
                // The rows keep alternating where the featured ones stop
                index={featured.length + index}
                locale={locale}
              />
            ))}
          </MoreProjects>
        )}
      </Section>

      <Section className="bg-muted/40">
        <SectionHeader
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
        />
        <Stagger className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map(({ key, icon: Icon }) => (
            <StaggerItem key={key} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-semibold">
                  {t(`skills.items.${key}.title`)}
                </h3>
                <p className="text-muted-foreground">
                  {t(`skills.items.${key}.body`)}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeader
                eyebrow={t('principles.eyebrow')}
                title={t('principles.title')}
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProcessSteps
              steps={PRINCIPLES.map((principle) => ({
                title: t(`principles.items.${principle}.title`),
                body: t(`principles.items.${principle}.body`),
              }))}
            />
          </div>
        </div>
      </Section>

      <Section className="bg-muted/40">
        <SectionHeader eyebrow={t('stack.eyebrow')} title={t('stack.title')} />
        <Stagger className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {STACK.map(({ key, tools }) => (
            <StaggerItem key={key} className="flex flex-col gap-3">
              <h3 className="font-caption text-caption tracking-[0.2em] text-muted-foreground uppercase">
                {t(`stack.groups.${key}`)}
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <li key={tool}>
                    <Chip className="bg-background px-4 py-2 text-sm text-foreground">
                      {tool}
                    </Chip>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBand
        title={tCommon('cta.title')}
        body={tCommon('cta.body')}
        button={tCommon('getInTouch')}
      />
    </>
  );
}

/** A case study row: preview and text side by side, alternating sides. */
function ProjectRow({
  project,
  index,
  locale,
}: {
  project: Project;
  index: number;
  locale: Locale;
}) {
  return (
    <Reveal>
      <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <ProjectPreview
          image={project.image}
          url={project.demoUrl ?? project.liveUrl}
          alt={project.title}
          className={cn(index % 2 === 1 && 'lg:order-last')}
        />
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <ProjectLogo logo={project.logo} />
            <div>
              <h3 className="text-h3 font-bold">{project.title}</h3>
              <p className="font-caption text-caption text-muted-foreground">
                {[clientOf(project, locale), yearsOf(project, locale)]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
          </div>
          <ProjectTags project={project} locale={locale} />
          <p className="text-muted-foreground">{project.summary[locale]}</p>
          <ul className="flex flex-col gap-2.5">
            {project.highlights[locale].map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <CheckIcon className="mt-1 size-4 shrink-0 text-primary" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}
