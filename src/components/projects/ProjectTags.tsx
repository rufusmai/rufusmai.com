import { useTranslations } from 'next-intl';

import { GitHubIcon } from '@/components/site/brandIcons';
import type { Project } from '@/content/types';
import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

import { StatusDot } from './StatusDot';

/**
 * The tags under a project's header: its status and, when its source code is
 * public (`sourceUrl`), an Open Source tag with the GitHub logo.
 */
export function ProjectTags({
  project,
  locale,
  tagClassName,
}: {
  project: Project;
  locale: Locale;
  /** Extra classes for each tag, e.g. a background */
  tagClassName?: string;
}) {
  const t = useTranslations('common');
  if (!project.status && !project.sourceUrl) return null;

  const tag = cn(
    'inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1 font-caption text-caption',
    tagClassName
  );

  return (
    <div className="flex flex-wrap gap-2">
      {project.status && (
        <p className={tag}>
          <StatusDot ended={project.ended} />
          <span className="sr-only">{t('status')}: </span>
          {project.status[locale]}
        </p>
      )}
      {project.sourceUrl && (
        <p className={tag}>
          <GitHubIcon className="size-3" />
          {t('openSource')}
        </p>
      )}
    </div>
  );
}
