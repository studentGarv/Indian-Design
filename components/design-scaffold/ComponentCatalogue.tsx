'use client';

import * as React from 'react';
import { Bell, Check, Clipboard, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Checkbox,
  Dialog,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  Table,
  Textarea,
  type TableColumn,
} from '@/components/ui';
import { Alert, StatusBadge } from '@/components/patterns';

type ApplicationRow = {
  id: string;
  service: string;
  updated: string;
  status: 'success' | 'warning' | 'pending';
  statusLabel: string;
};

type CatalogueCategory = {
  id: string;
  number: string;
  title: string;
  nativeTitle: string;
  nativeLang: string;
  description: string;
};

const snippets = {
  button: [
    '<Button variant="primary">Continue</Button>',
    '<Button variant="secondary">Save draft</Button>',
    '<Button variant="tertiary">Learn more</Button>',
  ].join('\n'),
  alert: [
    '<Alert variant="warning" title="Check the document">',
    '  The uploaded scan is difficult to read.',
    '</Alert>',
  ].join('\n'),
  form: [
    '<label htmlFor="full-name">Full name</label>',
    '<Input',
    '  id="full-name"',
    '  name="fullName"',
    '  autoComplete="name"',
    '  required',
    '/>',
  ].join('\n'),
  table: [
    '<Table',
    '  caption="Recent design system requests"',
    '  data={records}',
    '  columns={columns}',
    '  mobileRenderer={renderMobileRecord}',
    '/>',
  ].join('\n'),
  disclosure: [
    '<Accordion type="single" collapsible headingLevel="h3">',
    '  <AccordionItem value="usage">',
    '    <AccordionTrigger>When should I use this?</AccordionTrigger>',
    '    <AccordionContent>Usage guidance…</AccordionContent>',
    '  </AccordionItem>',
    '</Accordion>',
  ].join('\n'),
  dialog: [
    '<Dialog',
    '  open={open}',
    '  onOpenChange={setOpen}',
    '  title="Publish this pattern?"',
    '  description="Teams can use it immediately."',
    '>',
    '  {/* confirmation actions */}',
    '</Dialog>',
  ].join('\n'),
} as const;

function CopySnippet({ targetId }: { targetId: string }) {
  const t = useTranslations('componentsPage.catalogue');
  const [message, setMessage] = React.useState('');
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastMessageRef = React.useRef('');

  React.useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    []
  );

  const report = (next: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    const announced = next === lastMessageRef.current ? next + '\u00a0' : next;
    lastMessageRef.current = announced;
    setMessage('');
    requestAnimationFrame(() => setMessage(announced));
    timeoutRef.current = setTimeout(() => setMessage(''), 2000);
  };

  const copy = async () => {
    const target = document.getElementById(targetId);
    const text = target?.innerText.trim();
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      report(t('general.copied'));
    } catch {
      report(t('general.copyFailed'));
    }
  };

  return (
    <span className="catalogue-copy">
      <button type="button" onClick={copy}>
        {message.startsWith(t('general.copied')) ? (
          <Check aria-hidden="true" />
        ) : (
          <Clipboard aria-hidden="true" />
        )}
        {t('general.copy')}
      </button>
      <span className="catalogue-copy__status" role="status">
        {message}
      </span>
    </span>
  );
}

function CodeSnippet({ id, label, children }: { id: string; label: string; children: string }) {
  return (
    <div className="catalogue-code">
      <CopySnippet targetId={id} />
      {/* The code block is intentionally focusable so keyboard users can scroll long snippets. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <pre aria-label={label} tabIndex={0}>
        <code id={id}>{children}</code>
      </pre>
    </div>
  );
}

function ComponentSpec({
  name,
  source,
  children,
  code,
}: {
  name: string;
  source: string;
  children: React.ReactNode;
  code: string;
}) {
  const t = useTranslations('componentsPage.catalogue');
  const codeId = 'code-' + name.toLowerCase().replace(/\s+/g, '-');
  const titleId = codeId + '-title';

  return (
    <article className="catalogue-spec" aria-labelledby={titleId}>
      <div className="catalogue-spec__bar">
        <div>
          <span>{t('general.liveComponent')}</span>
          <h3 id={titleId}>{name}</h3>
        </div>
        <code>{source}</code>
      </div>
      <div className="catalogue-preview">{children}</div>
      <CodeSnippet id={codeId} label={t('general.copyExample', { name })}>
        {code}
      </CodeSnippet>
    </article>
  );
}

function CategoryHeading({ category }: { category: CatalogueCategory }) {
  const t = useTranslations('componentsPage.catalogue');
  return (
    <div className="catalogue-entry__head">
      <span className="catalogue-entry__number" aria-hidden="true">
        {category.number}
      </span>
      <div>
        <p className="catalogue-entry__native">
          <span lang={category.nativeLang}>{category.nativeTitle}</span>
          <span aria-hidden="true">·</span>
          {t('general.componentGroup')}
        </p>
        <h2 id={category.id + '-title'}>{category.title}</h2>
      </div>
      <p>{category.description}</p>
    </div>
  );
}

export function ComponentCatalogue() {
  const t = useTranslations('componentsPage.catalogue');
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [formMessage, setFormMessage] = React.useState('');
  const dialogTriggerRef = React.useRef<HTMLButtonElement>(null);
  const categories: CatalogueCategory[] = [
    {
      id: 'actions',
      number: '01',
      title: t('categories.actions.title'),
      nativeTitle: 'कार्य',
      nativeLang: 'hi',
      description: t('categories.actions.description'),
    },
    {
      id: 'feedback',
      number: '02',
      title: t('categories.feedback.title'),
      nativeTitle: 'প্রতিক্রিয়া',
      nativeLang: 'bn',
      description: t('categories.feedback.description'),
    },
    {
      id: 'forms',
      number: '03',
      title: t('categories.forms.title'),
      nativeTitle: 'படிவம்',
      nativeLang: 'ta',
      description: t('categories.forms.description'),
    },
    {
      id: 'data-display',
      number: '04',
      title: t('categories.data.title'),
      nativeTitle: 'માહિતી',
      nativeLang: 'gu',
      description: t('categories.data.description'),
    },
    {
      id: 'disclosure',
      number: '05',
      title: t('categories.disclosure.title'),
      nativeTitle: 'ವಿವರ',
      nativeLang: 'kn',
      description: t('categories.disclosure.description'),
    },
    {
      id: 'overlays',
      number: '06',
      title: t('categories.overlays.title'),
      nativeTitle: 'ਪੁਸ਼ਟੀ',
      nativeLang: 'pa',
      description: t('categories.overlays.description'),
    },
  ];
  const records: ApplicationRow[] = [
    {
      id: 'IN-24018',
      service: t('data.records.grant'),
      updated: t('data.records.dateOne'),
      status: 'success',
      statusLabel: t('feedback.statuses.approved'),
    },
    {
      id: 'IN-24027',
      service: t('data.records.review'),
      updated: t('data.records.dateTwo'),
      status: 'pending',
      statusLabel: t('feedback.statuses.inReview'),
    },
    {
      id: 'IN-24031',
      service: t('data.records.archive'),
      updated: t('data.records.dateThree'),
      status: 'warning',
      statusLabel: t('feedback.statuses.actionNeeded'),
    },
  ];
  const columns: TableColumn<ApplicationRow>[] = [
    {
      id: 'id',
      header: t('data.reference'),
      cell: (row) => <code>{row.id}</code>,
      sortable: true,
      sortValue: (row) => row.id,
    },
    {
      id: 'service',
      header: t('data.request'),
      cell: (row) => row.service,
      sortable: true,
      sortValue: (row) => row.service,
    },
    {
      id: 'updated',
      header: t('data.updated'),
      cell: (row) => row.updated,
    },
    {
      id: 'status',
      header: t('data.status'),
      cell: (row) => <StatusBadge variant={row.status} label={row.statusLabel} />,
    },
  ];

  return (
    <div className="catalogue-layout">
      <nav className="catalogue-index" aria-label={t('general.categoriesLabel')}>
        <p>{t('general.onThisPage')}</p>
        <ol>
          {categories.map((category) => (
            <li key={category.id}>
              <a href={'#' + category.id}>
                <span>{category.title}</span>
                <small lang={category.nativeLang}>{category.nativeTitle}</small>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="catalogue-sections">
        <section id="actions" className="catalogue-entry" aria-labelledby="actions-title">
          <CategoryHeading category={categories[0]} />
          <ComponentSpec name="Button" source="components/ui/button.tsx" code={snippets.button}>
            <div className="catalogue-preview--grid">
              <div className="catalogue-variant">
                <span>{t('actions.variants')}</span>
                <div className="catalogue-variant__content">
                  <Button variant="primary">{t('actions.continue')}</Button>
                  <Button variant="secondary">{t('actions.saveDraft')}</Button>
                  <Button variant="tertiary">{t('actions.learnMore')}</Button>
                  <Button variant="destructive">{t('actions.remove')}</Button>
                  <Button variant="icon" aria-label={t('actions.notifications')}>
                    <Bell aria-hidden="true" size={18} />
                  </Button>
                </div>
              </div>
              <div className="catalogue-variant">
                <span>{t('actions.states')}</span>
                <div className="catalogue-variant__content">
                  <Button variant="primary" loading loadingText={t('actions.savingDraft')}>
                    {t('actions.saving')}
                  </Button>
                  <Button
                    variant="secondary"
                    disabled
                    disabledReason={t('actions.disabledReason')}
                  >
                    {t('actions.submit')}
                  </Button>
                </div>
              </div>
            </div>
          </ComponentSpec>
          <div className="catalogue-notes">
            <div className="catalogue-note">
              <strong>{t('actions.notes.useTitle')}</strong>
              <span>{t('actions.notes.useText')}</span>
            </div>
            <div className="catalogue-note">
              <strong>{t('actions.notes.avoidTitle')}</strong>
              <span>{t('actions.notes.avoidText')}</span>
            </div>
            <div className="catalogue-note">
              <strong>{t('actions.notes.accessibilityTitle')}</strong>
              <span>{t('actions.notes.accessibilityText')}</span>
            </div>
          </div>
        </section>

        <section id="feedback" className="catalogue-entry" aria-labelledby="feedback-title">
          <CategoryHeading category={categories[1]} />
          <ComponentSpec name="Alert" source="components/patterns/Alert.tsx" code={snippets.alert}>
            <div className="catalogue-alerts">
              <Alert variant="info" title={t('feedback.beforeTitle')}>
                {t('feedback.beforeText')}
              </Alert>
              <Alert variant="success" title={t('feedback.savedTitle')}>
                {t('feedback.savedText')}
              </Alert>
              <Alert variant="warning" title={t('feedback.checkTitle')}>
                {t('feedback.checkText')}
              </Alert>
              <Alert variant="error" title={t('feedback.failedTitle')}>
                {t('feedback.failedText')}
              </Alert>
            </div>
            <div className="catalogue-statuses" aria-label={t('feedback.statusExamples')}>
              <StatusBadge variant="success" label={t('feedback.statuses.approved')} />
              <StatusBadge variant="pending" label={t('feedback.statuses.inReview')} />
              <StatusBadge variant="warning" label={t('feedback.statuses.actionNeeded')} />
              <StatusBadge variant="error" label={t('feedback.statuses.notAccepted')} />
              <StatusBadge variant="info" label={t('feedback.statuses.information')} />
            </div>
          </ComponentSpec>
        </section>

        <section id="forms" className="catalogue-entry" aria-labelledby="forms-title">
          <CategoryHeading category={categories[2]} />
          <ComponentSpec name="Form controls" source="components/ui" code={snippets.form}>
            <form
              className="catalogue-form"
              aria-labelledby="demo-form-title"
              action="#forms"
              method="get"
              onSubmit={(event) => {
                event.preventDefault();
                setFormMessage(t('forms.savedMessage'));
              }}
            >
              <h3 id="demo-form-title" className="sr-only">
                {t('forms.exampleTitle')}
              </h3>
              <div className="catalogue-form__row">
                <div className="catalogue-field">
                  <label htmlFor="catalogue-name">{t('forms.fullName')}</label>
                  <small id="catalogue-name-hint">{t('forms.nameHint')}</small>
                  <Input
                    id="catalogue-name"
                    name="fullName"
                    autoComplete="name"
                    aria-describedby="catalogue-name-hint"
                    enterKeyHint="next"
                    placeholder={t('forms.namePlaceholder')}
                    required
                  />
                </div>
                <div className="catalogue-field">
                  <label htmlFor="catalogue-language">{t('forms.preferredLanguage')}</label>
                  <Select
                    id="catalogue-language"
                    name="language"
                    defaultValue="hi"
                    options={[
                      { value: 'en', label: 'English' },
                      { value: 'hi', label: 'हिन्दी' },
                      { value: 'bn', label: 'বাংলা' },
                      { value: 'ta', label: 'தமிழ்' },
                      { value: 'te', label: 'తెలుగు' },
                      { value: 'mr', label: 'मराठी' },
                      { value: 'gu', label: 'ગુજરાતી' },
                      { value: 'kn', label: 'ಕನ್ನಡ' },
                      { value: 'ml', label: 'മലയാളം' },
                      { value: 'pa', label: 'ਪੰਜਾਬੀ' },
                    ]}
                  />
                </div>
              </div>
              <RadioGroup legend={t('forms.contactLegend')} defaultValue="email" name="contact">
                <RadioGroupItem value="email" label={t('forms.email')} />
                <RadioGroupItem value="phone" label={t('forms.phone')} />
              </RadioGroup>
              <Textarea
                label={t('forms.context')}
                name="context"
                helpText={t('forms.contextHelp')}
                maxLength={280}
                showCharCount
              />
              <Checkbox
                name="review"
                label={t('forms.reviewLabel')}
                description={t('forms.reviewDescription')}
              />
              <div className="catalogue-variant__content">
                <Button variant="primary" type="submit">
                  <Send aria-hidden="true" size={17} /> {t('forms.saveExample')}
                </Button>
                <p className="catalogue-form__result" role="status">
                  {formMessage}
                </p>
              </div>
            </form>
          </ComponentSpec>
        </section>

        <section id="data-display" className="catalogue-entry" aria-labelledby="data-display-title">
          <CategoryHeading category={categories[3]} />
          <ComponentSpec name="Table" source="components/ui/table.tsx" code={snippets.table}>
            <Table
              caption={t('data.caption')}
              data={records}
              columns={columns}
              getRowKey={(row) => row.id}
              mobileRenderer={(row) => (
                <div className="catalogue-mobile-record">
                  <div>
                    <span>{t('data.reference')}</span>
                    <code>{row.id}</code>
                  </div>
                  <strong>{row.service}</strong>
                  <div>
                    <span>{t('data.updated')}</span>
                    <span>{row.updated}</span>
                  </div>
                  <StatusBadge variant={row.status} label={row.statusLabel} />
                </div>
              )}
            />
          </ComponentSpec>
        </section>

        <section id="disclosure" className="catalogue-entry" aria-labelledby="disclosure-title">
          <CategoryHeading category={categories[4]} />
          <ComponentSpec
            name="Accordion"
            source="components/ui/accordion.tsx"
            code={snippets.disclosure}
          >
            <Accordion type="single" collapsible headingLevel="h3" className="catalogue-disclosure">
              <AccordionItem value="usage">
                <AccordionTrigger>{t('disclosure.whenTitle')}</AccordionTrigger>
                <AccordionContent>{t('disclosure.whenText')}</AccordionContent>
              </AccordionItem>
              <AccordionItem value="language">
                <AccordionTrigger>{t('disclosure.languageTitle')}</AccordionTrigger>
                <AccordionContent>{t('disclosure.languageText')}</AccordionContent>
              </AccordionItem>
            </Accordion>
          </ComponentSpec>
        </section>

        <section id="overlays" className="catalogue-entry" aria-labelledby="overlays-title">
          <CategoryHeading category={categories[5]} />
          <ComponentSpec name="Dialog" source="components/ui/dialog.tsx" code={snippets.dialog}>
            <Button ref={dialogTriggerRef} variant="secondary" onClick={() => setDialogOpen(true)}>
              {t('overlays.open')}
            </Button>
            <Dialog
              open={dialogOpen}
              onOpenChange={setDialogOpen}
              triggerRef={dialogTriggerRef}
              title={t('overlays.title')}
              description={t('overlays.description')}
            >
              <p className="text-sm text-content-secondary">
                {t('overlays.check')}
              </p>
              <div className="catalogue-dialog-actions">
                <Button variant="secondary" onClick={() => setDialogOpen(false)}>
                  {t('overlays.keepEditing')}
                </Button>
                <Button variant="primary" onClick={() => setDialogOpen(false)}>
                  {t('overlays.publish')}
                </Button>
              </div>
            </Dialog>
          </ComponentSpec>
        </section>
      </div>
    </div>
  );
}
