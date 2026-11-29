import {
  ArrowRightIcon,
  BriefcaseIcon,
  FlaskConicalIcon,
  GraduationCapIcon,
  type LucideIcon,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

import { NumiLink } from '@/components/about/NumiLink';
import { ContactCard } from '@/components/contact/ContactCard';
import { Hero } from '@/components/hero/Hero';
import { FlightPath } from '@/components/motion/FlightPath';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectCarousel } from '@/components/projects/ProjectCarousel';
import { ProjectLinks } from '@/components/projects/ProjectLinks';
import { ProjectLogo } from '@/components/projects/ProjectLogo';
import { ProjectPreview } from '@/components/projects/ProjectPreview';
import { ProjectTags } from '@/components/projects/ProjectTags';
import { CtaBand } from '@/components/site/CtaBand';
import { JsonLd } from '@/components/site/JsonLd';
import {
  Chip,
  Eyebrow,
  Section,
  SectionHeader,
} from '@/components/site/Section';
import { Button } from '@/components/ui/button';
import { education, experience, profile } from '@/content/profile';
import { getProject, getProjectsByBrand } from '@/content/projects';
import type { TimelineEntry } from '@/content/types';
import type { LocaleParams } from '@/i18n/request';
import { Link, type Locale } from '@/i18n/routing';
import { getPageMetadata, HOST } from '@/lib/metadata';

export const dynamic = 'force-static';

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return getPageMetadata({
    href: '/',
    locale,
    title: t('title'),
    description: t('description'),
    absoluteTitle: true,
  });
}

export default function HomePage({ params }: LocaleParams) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations('home');
  const tCommon = useTranslations('common');

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Person',
              '@id': `${HOST}/#person`,
              name: profile.name,
              url: HOST,
              image: `${HOST}${profile.portrait.src}`,
              jobTitle: 'Senior Software Engineer',
              worksFor: {
                '@type': 'Organization',
                name: 'numi solutions GmbH',
              },
              alumniOf: [
                'Ludwig-Maximilians-Universität München',
                'Universität Hamburg',
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Hamburg',
                addressCountry: 'DE',
              },
              sameAs: [profile.links.linkedin, profile.links.github],
              // A portfolio: no service on offer, only what Rufus knows
              knowsAbout: [
                'Web development',
                'Web applications',
                'Backend development',
                'Cloud infrastructure',
                'AI integration',
              ],
            },
          ],
        }}
      />

      <FlightPath>
        <Hero
          copy={{
            eyebrow: t('hero.eyebrow'),
            name: profile.name,
            title: t('hero.title'),
            education: {
              lmu: {
                degree: t('hero.education.lmu.degree'),
                year: t('hero.education.lmu.year'),
                school: t('hero.education.lmu.school'),
              },
              uhh: {
                degree: t('hero.education.uhh.degree'),
                year: t('hero.education.uhh.year'),
                school: t('hero.education.uhh.school'),
              },
            },
            experience: {
              label: t('hero.experience.label'),
              since: t('hero.experience.since', {
                since: profile.engineeringSince,
              }),
            },
            photoAlt: t('hero.photoAlt'),
            ctaProjects: t('hero.ctaProjects'),
            ctaLogin: t('hero.ctaLogin'),
            ctaContact: t('hero.ctaContact'),
            scroll: t('hero.scroll'),
          }}
        />

        <About locale={locale} />
        <ConsultingProjects />
        <LabsProjects locale={locale} />
        <Journey locale={locale} />

        <CtaBand
          title={tCommon('cta.title')}
          body={tCommon('cta.body')}
          button={tCommon('getInTouch')}
          // Straight down the right margin, then the beetle lands on the band
          flight="R,-0.25;0.9,-0.07"
        />
      </FlightPath>
    </>
  );
}

function About({ locale }: { locale: Locale }) {
  const t = useTranslations('home.about');
  const since = profile.freelanceSince;
  const facts: { icon: LucideIcon; label: string }[] = [
    { icon: BriefcaseIcon, label: t('facts.role') },
    { icon: FlaskConicalIcon, label: t('facts.freelance', { since }) },
    { icon: GraduationCapIcon, label: t('facts.study') },
  ];

  return (
    <Section id="about" className="scroll-mt-16">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <div className="flex flex-col gap-6">
            <Eyebrow>{t('eyebrow')}</Eyebrow>
            <h2 className="text-h2 font-bold">{t('title')}</h2>
            {/* The copy breaks its lines with `\n`; <numi> marks the employer */}
            <p className="text-lead whitespace-pre-line text-muted-foreground">
              {t.rich('body', {
                numi: (chunks) => <NumiLink>{chunks}</NumiLink>,
              })}
            </p>
            <ul className="flex flex-col gap-3">
              {facts.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <p className="sr-only">{profile.location[locale]}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <ContactCard />
        </Reveal>
      </div>
    </Section>
  );
}

function LabsProjects({ locale }: { locale: Locale }) {
  const t = useTranslations('home.labs');

  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader
          eyebrow={t('eyebrow')}
          title={t('title')}
          lead={t('lead')}
        />
        <Button asChild variant="outline" className="group">
          <Link href="/labs">
            {t('cta')}
            <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </div>
      <div className="mt-10 flex flex-col gap-6">
        {getProjectsByBrand('labs').map((project) => (
          <Reveal key={project.slug}>
            <article className="grid items-center gap-8 rounded-3xl border border-border bg-card p-4 shadow-card sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-8">
              <ProjectPreview
                image={project.image}
                url={project.demoUrl ?? project.liveUrl}
                alt={project.title}
                className="shadow-none"
              />
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <ProjectLogo logo={project.logo} />
                  <div>
                    <h3 className="text-h3 font-bold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {project.subtitle[locale]}
                    </p>
                  </div>
                </div>
                <ProjectTags project={project} locale={locale} />
                <p className="text-muted-foreground">
                  {project.summary[locale]}
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 6).map((tech) => (
                    <li key={tech}>
                      <Chip>{tech}</Chip>
                    </li>
                  ))}
                </ul>
                <ProjectLinks project={project} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ConsultingProjects() {
  const t = useTranslations('home.consulting');
  const projects = getProjectsByBrand('consulting');

  return (
    // The first projects after About; the hero's "View projects" glides here
    <Section id="projects" className="scroll-mt-16 bg-muted/40">
      <ProjectCarousel
        header={
          <SectionHeader
            eyebrow={t('eyebrow')}
            title={t('title')}
            lead={t('lead')}
          />
        }
        action={
          <Button asChild variant="outline" className="group">
            <Link href="/consulting">
              {t('cta')}
              <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </Button>
        }
        labels={{
          carousel: t('carousel.label'),
          previous: t('carousel.previous'),
          next: t('carousel.next'),
          slides: projects.map((project, index) =>
            t('carousel.slide', {
              title: project.title,
              index: index + 1,
              count: projects.length,
            })
          ),
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ProjectCarousel>
    </Section>
  );
}

function Journey({ locale }: { locale: Locale }) {
  const t = useTranslations('home.journey');

  return (
    <Section className="bg-muted/40">
      <SectionHeader eyebrow={t('eyebrow')} title={t('title')} />
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <Timeline
          title={t('experience')}
          icon={BriefcaseIcon}
          entries={experience}
          locale={locale}
          currentLabel={t('current')}
        />
        <Timeline
          title={t('education')}
          icon={GraduationCapIcon}
          entries={education}
          locale={locale}
          currentLabel={t('current')}
        />
      </div>
    </Section>
  );
}

function Timeline({
  title,
  icon: Icon,
  entries,
  locale,
  currentLabel,
}: {
  title: string;
  icon: LucideIcon;
  entries: TimelineEntry[];
  locale: Locale;
  currentLabel: string;
}) {
  const t = useTranslations('home.journey');

  return (
    <div className="flex flex-col gap-6">
      <h3 className="flex items-center gap-3 text-h3 font-bold">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        {title}
      </h3>
      <Stagger
        as="ol"
        className="relative flex flex-col gap-8 border-l border-border pl-6"
      >
        {entries.map((entry) => (
          <StaggerItem
            as="li"
            key={`${entry.organisation}-${entry.title.en}`}
            className="relative flex flex-col gap-1.5"
          >
            <span
              className={`absolute top-1.5 left-[-1.95rem] size-3 rounded-full border-2 border-background ${
                entry.current ? 'bg-primary' : 'bg-border'
              }`}
            />
            <p className="flex flex-wrap items-center gap-2 font-caption text-caption text-muted-foreground">
              {entry.period[locale]}
              {entry.current && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">
                  {currentLabel}
                </span>
              )}
            </p>
            <p className="font-heading text-lg font-semibold">
              {entry.title[locale]}
            </p>
            <p className="flex items-center gap-2 text-sm font-medium">
              {entry.logo ? (
                // Sized here: not every SVG states its own size
                <Image
                  src={entry.logo}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="size-5 shrink-0 object-contain"
                />
              ) : (
                // The organisation's initials where there is no free logo
                <span
                  aria-hidden="true"
                  className="flex size-5 shrink-0 items-center justify-center rounded bg-muted text-[0.5625rem] font-semibold text-muted-foreground"
                >
                  {entry.organisation
                    .split(' ')
                    .map((word) => word[0])
                    .join('')
                    .slice(0, 2)}
                </span>
              )}
              {entry.organisation}
            </p>
            {entry.description && (
              <p className="text-sm text-muted-foreground">
                {entry.description[locale]}
              </p>
            )}
            <CaseStudyLink slug={entry.caseStudy} label={t('caseStudy')} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

/** Links a timeline entry to the case study of its work, if there is one. */
function CaseStudyLink({ slug, label }: { slug?: string; label: string }) {
  const project = slug ? getProject(slug) : undefined;
  if (!project?.caseStudy) return null;

  return (
    <Link
      href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
      className="group mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary"
    >
      {label}: {project.title}
      <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
