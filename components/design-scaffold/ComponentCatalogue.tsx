'use client';

import * as React from 'react';
import { Bell, Check, Clipboard, Send } from 'lucide-react';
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

const categories: CatalogueCategory[] = [
  {
    id: 'actions',
    number: '01',
    title: 'Actions',
    nativeTitle: 'कार्य',
    nativeLang: 'hi',
    description:
      'Use one clear primary action per region. Secondary and tertiary actions preserve hierarchy without hiding available choices.',
  },
  {
    id: 'feedback',
    number: '02',
    title: 'Feedback',
    nativeTitle: 'প্রতিক্রিয়া',
    nativeLang: 'bn',
    description:
      'Pair colour with text and iconography. Use alerts for messages that need context and badges for compact, persistent status.',
  },
  {
    id: 'forms',
    number: '03',
    title: 'Forms',
    nativeTitle: 'படிவம்',
    nativeLang: 'ta',
    description:
      'Visible labels, persistent help, native autofill hints, and clear grouping help forms work across scripts and input methods.',
  },
  {
    id: 'data-display',
    number: '04',
    title: 'Data display',
    nativeTitle: 'માહિતી',
    nativeLang: 'gu',
    description:
      'Preserve table semantics on larger screens and provide an intentionally structured card representation when the available space becomes narrow.',
  },
  {
    id: 'disclosure',
    number: '05',
    title: 'Disclosure',
    nativeTitle: 'ವಿವರ',
    nativeLang: 'kn',
    description:
      'Accordions shorten supporting material without hiding a task’s essential requirements or primary decision.',
  },
  {
    id: 'overlays',
    number: '06',
    title: 'Overlays',
    nativeTitle: 'ਪੁਸ਼ਟੀ',
    nativeLang: 'pa',
    description:
      'Reserve modal dialogs for decisions that genuinely interrupt the page. Keep the safe action easy to find and always return focus to the trigger.',
  },
];

const records: ApplicationRow[] = [
  {
    id: 'IN-24018',
    service: 'Craft documentation grant',
    updated: '28 Nov 2026',
    status: 'success',
    statusLabel: 'Approved',
  },
  {
    id: 'IN-24027',
    service: 'Language resource review',
    updated: '30 Nov 2026',
    status: 'pending',
    statusLabel: 'In review',
  },
  {
    id: 'IN-24031',
    service: 'Archive image request',
    updated: '1 Dec 2026',
    status: 'warning',
    statusLabel: 'Action needed',
  },
];

const columns: TableColumn<ApplicationRow>[] = [
  {
    id: 'id',
    header: 'Reference',
    cell: (row) => <code>{row.id}</code>,
    sortable: true,
    sortValue: (row) => row.id,
  },
  {
    id: 'service',
    header: 'Request',
    cell: (row) => row.service,
    sortable: true,
    sortValue: (row) => row.service,
  },
  {
    id: 'updated',
    header: 'Updated',
    cell: (row) => row.updated,
  },
  {
    id: 'status',
    header: 'Status',
    cell: (row) => <StatusBadge variant={row.status} label={row.statusLabel} />,
  },
];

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
      report('Copied');
    } catch {
      report('Copy failed');
    }
  };

  return (
    <span className="catalogue-copy">
      <button type="button" onClick={copy}>
        {message.startsWith('Copied') ? (
          <Check aria-hidden="true" />
        ) : (
          <Clipboard aria-hidden="true" />
        )}
        Copy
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
  const codeId = 'code-' + name.toLowerCase().replace(/\s+/g, '-');
  const titleId = codeId + '-title';

  return (
    <article className="catalogue-spec" aria-labelledby={titleId}>
      <div className="catalogue-spec__bar">
        <div>
          <span>Live component</span>
          <h3 id={titleId}>{name}</h3>
        </div>
        <code>{source}</code>
      </div>
      <div className="catalogue-preview">{children}</div>
      <CodeSnippet id={codeId} label={'Copy ' + name + ' example'}>
        {code}
      </CodeSnippet>
    </article>
  );
}

function CategoryHeading({ category }: { category: CatalogueCategory }) {
  return (
    <div className="catalogue-entry__head">
      <span className="catalogue-entry__number" aria-hidden="true">
        {category.number}
      </span>
      <div>
        <p className="catalogue-entry__native">
          <span lang={category.nativeLang}>{category.nativeTitle}</span>
          <span aria-hidden="true">·</span>
          Component group
        </p>
        <h2 id={category.id + '-title'}>{category.title}</h2>
      </div>
      <p>{category.description}</p>
    </div>
  );
}

export function ComponentCatalogue() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [formMessage, setFormMessage] = React.useState('');
  const dialogTriggerRef = React.useRef<HTMLButtonElement>(null);

  return (
    <div className="catalogue-layout">
      <nav className="catalogue-index" aria-label="Component categories">
        <p>On this page</p>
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
                <span>Variants</span>
                <div className="catalogue-variant__content">
                  <Button variant="primary">Continue</Button>
                  <Button variant="secondary">Save draft</Button>
                  <Button variant="tertiary">Learn more</Button>
                  <Button variant="destructive">Remove</Button>
                  <Button variant="icon" aria-label="View notifications">
                    <Bell aria-hidden="true" size={18} />
                  </Button>
                </div>
              </div>
              <div className="catalogue-variant">
                <span>States</span>
                <div className="catalogue-variant__content">
                  <Button variant="primary" loading loadingText="Saving draft">
                    Saving
                  </Button>
                  <Button
                    variant="secondary"
                    disabled
                    disabledReason="Complete the required fields first."
                  >
                    Submit
                  </Button>
                </div>
              </div>
            </div>
          </ComponentSpec>
          <div className="catalogue-notes">
            <div className="catalogue-note">
              <strong>Use</strong>
              <span>For navigation, submission, confirmation, or a direct interface action.</span>
            </div>
            <div className="catalogue-note">
              <strong>Avoid</strong>
              <span>Multiple primary buttons competing within the same decision area.</span>
            </div>
            <div className="catalogue-note">
              <strong>Accessibility</strong>
              <span>Icon-only actions require a specific accessible name.</span>
            </div>
          </div>
        </section>

        <section id="feedback" className="catalogue-entry" aria-labelledby="feedback-title">
          <CategoryHeading category={categories[1]} />
          <ComponentSpec name="Alert" source="components/patterns/Alert.tsx" code={snippets.alert}>
            <div className="catalogue-alerts">
              <Alert variant="info" title="Before you begin">
                Keep your reference number nearby.
              </Alert>
              <Alert variant="success" title="Draft saved">
                You can safely return to this work later.
              </Alert>
              <Alert variant="warning" title="Check the document">
                The uploaded scan is difficult to read.
              </Alert>
              <Alert variant="error" title="Submission failed">
                Nothing was sent. Check your connection and try again.
              </Alert>
            </div>
            <div className="catalogue-statuses" aria-label="Status badge examples">
              <StatusBadge variant="success" label="Approved" />
              <StatusBadge variant="pending" label="In review" />
              <StatusBadge variant="warning" label="Action needed" />
              <StatusBadge variant="error" label="Not accepted" />
              <StatusBadge variant="info" label="Information" />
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
                setFormMessage('Example saved locally for this preview.');
              }}
            >
              <h3 id="demo-form-title" className="sr-only">
                Form component example
              </h3>
              <div className="catalogue-form__row">
                <div className="catalogue-field">
                  <label htmlFor="catalogue-name">Full name</label>
                  <small id="catalogue-name-hint">
                    Use the spelling shown on your supporting document.
                  </small>
                  <Input
                    id="catalogue-name"
                    name="fullName"
                    autoComplete="name"
                    aria-describedby="catalogue-name-hint"
                    enterKeyHint="next"
                    placeholder="Name in your preferred script"
                    required
                  />
                </div>
                <div className="catalogue-field">
                  <label htmlFor="catalogue-language">Preferred language</label>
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
              <RadioGroup legend="How should we contact you?" defaultValue="email" name="contact">
                <RadioGroupItem value="email" label="Email" />
                <RadioGroupItem value="phone" label="Phone" />
              </RadioGroup>
              <Textarea
                label="Additional context"
                name="context"
                helpText="Write in any supported language."
                maxLength={280}
                showCharCount
              />
              <Checkbox
                name="review"
                label="I reviewed the information above"
                description="This example does not submit or store personal data."
              />
              <div className="catalogue-variant__content">
                <Button variant="primary" type="submit">
                  <Send aria-hidden="true" size={17} /> Save example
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
              caption="Recent design system requests"
              data={records}
              columns={columns}
              getRowKey={(row) => row.id}
              mobileRenderer={(row) => (
                <div className="catalogue-mobile-record">
                  <div>
                    <span>Reference</span>
                    <code>{row.id}</code>
                  </div>
                  <strong>{row.service}</strong>
                  <div>
                    <span>Updated</span>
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
                <AccordionTrigger>When should I use an accordion?</AccordionTrigger>
                <AccordionContent>
                  Use it for optional explanations, definitions, or secondary details. Keep
                  requirements and important warnings visible.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="language">
                <AccordionTrigger>Will it work with longer translations?</AccordionTrigger>
                <AccordionContent>
                  Yes. Trigger text wraps, spacing uses relative units, and the disclosure icon
                  remains separate from the label.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ComponentSpec>
        </section>

        <section id="overlays" className="catalogue-entry" aria-labelledby="overlays-title">
          <CategoryHeading category={categories[5]} />
          <ComponentSpec name="Dialog" source="components/ui/dialog.tsx" code={snippets.dialog}>
            <Button ref={dialogTriggerRef} variant="secondary" onClick={() => setDialogOpen(true)}>
              Open confirmation example
            </Button>
            <Dialog
              open={dialogOpen}
              onOpenChange={setDialogOpen}
              triggerRef={dialogTriggerRef}
              title="Publish this pattern?"
              description="Teams will be able to use it immediately after publishing."
            >
              <p className="text-sm text-content-secondary">
                Check the guidance, accessibility notes, and implementation example before making
                the pattern available.
              </p>
              <div className="catalogue-dialog-actions">
                <Button variant="secondary" onClick={() => setDialogOpen(false)}>
                  Keep editing
                </Button>
                <Button variant="primary" onClick={() => setDialogOpen(false)}>
                  Publish pattern
                </Button>
              </div>
            </Dialog>
          </ComponentSpec>
        </section>
      </div>
    </div>
  );
}
