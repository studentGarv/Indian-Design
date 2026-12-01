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
      <pre aria-label={label}>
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

  return (
    <div className="catalogue-spec">
      <div className="catalogue-spec__bar">
        <span>Live example</span>
        <code>{source}</code>
      </div>
      <div className="catalogue-preview">{children}</div>
      <CodeSnippet id={codeId} label={'Copy ' + name + ' example'}>
        {code}
      </CodeSnippet>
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
          <li>
            <a href="#actions">Actions</a>
          </li>
          <li>
            <a href="#feedback">Feedback</a>
          </li>
          <li>
            <a href="#forms">Forms</a>
          </li>
          <li>
            <a href="#data-display">Data display</a>
          </li>
          <li>
            <a href="#disclosure">Disclosure</a>
          </li>
          <li>
            <a href="#overlays">Overlays</a>
          </li>
        </ol>
      </nav>

      <div className="catalogue-sections">
        <section id="actions" className="catalogue-entry" aria-labelledby="actions-title">
          <div className="catalogue-entry__head">
            <h2 id="actions-title">Actions</h2>
            <p>
              Use one clear primary action per region. Secondary and tertiary actions preserve
              hierarchy without hiding available choices.
            </p>
          </div>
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
          <div className="catalogue-entry__head">
            <h2 id="feedback-title">Feedback</h2>
            <p>
              Pair colour with text and iconography. Use alerts for messages that need context and
              badges for compact, persistent status.
            </p>
          </div>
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
          <div className="catalogue-entry__head">
            <h2 id="forms-title">Forms</h2>
            <p>
              Visible labels, persistent help, native autofill hints, and clear grouping help forms
              work across scripts and input methods.
            </p>
          </div>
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
                  <Input
                    id="catalogue-name"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Name in your preferred script"
                    required
                  />
                  <small>Use the spelling shown on your supporting document.</small>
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

        <section id="data-display" className="catalogue-entry" aria-labelledby="data-title">
          <div className="catalogue-entry__head">
            <h2 id="data-title">Data display</h2>
            <p>
              Preserve table semantics on larger screens and provide an intentionally structured
              card representation when the available space becomes narrow.
            </p>
          </div>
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
          <div className="catalogue-entry__head">
            <h2 id="disclosure-title">Disclosure</h2>
            <p>
              Accordions shorten supporting material without hiding a task’s essential requirements
              or primary decision.
            </p>
          </div>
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
          <div className="catalogue-entry__head">
            <h2 id="overlays-title">Overlays</h2>
            <p>
              Reserve modal dialogs for decisions that genuinely interrupt the page. Keep the safe
              action easy to find and always return focus to the trigger.
            </p>
          </div>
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
