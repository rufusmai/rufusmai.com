import { InfoIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

/** Shared frame for the imprint and the privacy policy. */
export function LegalPage({
  title,
  draft = false,
  children,
}: {
  title: string;
  /** Shows the notice that bracketed values still have to be filled in. */
  draft?: boolean;
  children: React.ReactNode;
}) {
  const t = useTranslations('legal');

  return (
    <article className="container max-w-3xl pt-36 pb-24 sm:pt-44">
      <h1 className="text-h2 font-bold">{title}</h1>
      {draft && (
        <p className="mt-8 flex gap-2 rounded-2xl bg-muted p-4 text-sm text-muted-foreground">
          <InfoIcon className="mt-0.5 size-4 shrink-0" />
          {t('placeholderNotice')}
        </p>
      )}
      <div className="prose mt-10 max-w-none prose-zinc prose-headings:scroll-mt-28 prose-headings:font-heading prose-a:text-primary prose-a:underline-offset-4 prose-code:before:content-none prose-code:after:content-none">
        {children}
      </div>
    </article>
  );
}
