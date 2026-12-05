import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  FileCheck2,
  IndianRupee,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';
import { SERVICE_TASKS, getTaskBySlug } from '@/lib/data/tasks';
import { supportedLocales } from '@/lib/i18n/config';
import { TaskActionClient } from './TaskActionClient';

export const revalidate = 3600;

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    SERVICE_TASKS.map((task) => ({ locale, taskSlug: task.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { taskSlug: string };
}): Promise<Metadata> {
  const task = getTaskBySlug(params.taskSlug);
  if (!task) return { title: 'Service Not Found' };
  return { title: task.title, description: task.shortDescription };
}

export default async function TaskDetailPage({
  params,
}: {
  params: { locale: string; taskSlug: string };
}) {
  const { locale, taskSlug } = params;
  setRequestLocale(locale);
  const task = getTaskBySlug(taskSlug);
  if (!task) notFound();

  const tNav = await getTranslations('nav');
  const tTrust = await getTranslations('trust');
  const tHelp = await getTranslations('help');
  const relatedTasks = task.relatedSlugs
    .map((slug) => getTaskBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="scaffold-page task-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="task-main">
        <div className="scaffold-container">
          <nav aria-label="Breadcrumb" className="task-breadcrumb">
            <ol>
              <li>
                <Link href={`/${locale}`}>{tNav('home')}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/${locale}/tasks`}>{tNav('tasks')}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{task.title}</li>
            </ol>
          </nav>

          <header className="task-hero">
            <div className="task-hero__copy">
              <Link className="task-back-link" href={`/${locale}/tasks`}>
                <ArrowLeft aria-hidden="true" size={17} /> All services
              </Link>
              <p className="task-hero__category">{task.category} service</p>
              <h1>{task.title}</h1>
              <p>{task.shortDescription}</p>
            </div>

            <dl className="task-hero__facts">
              <div>
                <dt>
                  <Clock3 aria-hidden="true" size={18} /> Time
                </dt>
                <dd>{task.estimatedTime}</dd>
              </div>
              <div>
                <dt>
                  <IndianRupee aria-hidden="true" size={18} /> Government fee
                </dt>
                <dd>{task.feeInr === 0 ? 'Free · ₹0' : `₹${task.feeInr}`}</dd>
              </div>
              <div>
                <dt>
                  <FileCheck2 aria-hidden="true" size={18} /> Documents
                </dt>
                <dd>{task.requiredDocuments.length} required</dd>
              </div>
            </dl>
          </header>

          {/* This becomes horizontally scrollable on small screens and needs keyboard access. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <nav className="task-route" aria-label="Service journey" tabIndex={0}>
            <ol>
              <li aria-current="step">
                <span>01</span>
                <div>
                  <strong>Prepare</strong>
                  <small>Check before starting</small>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Apply</strong>
                  <small>Share basic details</small>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Track</strong>
                  <small>Keep your reference</small>
                </div>
              </li>
            </ol>
          </nav>

          <div className="task-layout">
            <div className="task-content">
              <section aria-labelledby="prepare-title" className="task-section">
                <div className="task-section__head">
                  <p>पहले तैयारी · Prepare first</p>
                  <h2 id="prepare-title">Check what you need</h2>
                  <span>Nothing is submitted until you confirm the application.</span>
                </div>

                <div className="task-requirement-grid">
                  <article>
                    <div className="task-requirement-grid__icon" aria-hidden="true">
                      <Check size={20} />
                    </div>
                    <h3>Who can apply</h3>
                    <ul>
                      {task.eligibility.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>

                  <article>
                    <div className="task-requirement-grid__icon" aria-hidden="true">
                      <FileCheck2 size={20} />
                    </div>
                    <h3>Documents to keep ready</h3>
                    <ul>
                      {task.requiredDocuments.map((document) => (
                        <li key={document}>{document}</li>
                      ))}
                    </ul>
                  </article>
                </div>
              </section>

              <section aria-labelledby="fee-title" className="task-fee-card">
                <div>
                  <IndianRupee aria-hidden="true" size={21} />
                  <p>Full fee</p>
                  <h2 id="fee-title">{task.feeInr === 0 ? '₹0 · No charge' : `₹${task.feeInr}`}</h2>
                </div>
                <p>{task.feeNotes}</p>
              </section>

              <section aria-labelledby="terms-title" className="task-section task-section--compact">
                <div className="task-section__head">
                  <p>Transparent by design</p>
                  <h2 id="terms-title">Terms and limitations</h2>
                </div>
                <div className="task-terms">
                  <div>
                    <h3>What to expect</h3>
                    <ul>
                      {task.terms.map((term) => (
                        <li key={term}>{term}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>Important limits</h3>
                    <ul>
                      {task.limitations.map((limit) => (
                        <li key={limit}>{limit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            <aside className="task-action-column" aria-labelledby="start-task-heading">
              <div className="task-action-column__intro">
                <p>Step 2 of the journey</p>
                <h2 id="start-task-heading">Start your application</h2>
                <span>Your details stay in this browser for this demonstration.</span>
              </div>
              <TaskActionClient taskTitle={task.title} feeInr={task.feeInr} />
              <div className="task-security-note">
                <ShieldCheck aria-hidden="true" size={19} />
                <p>
                  <strong>Designed for trust</strong>
                  Do not share identity numbers or OTPs in this example.
                </p>
              </div>
            </aside>
          </div>

          <section aria-labelledby="task-trust-heading" className="task-authority">
            <Landmark aria-hidden="true" size={24} />
            <div>
              <p>Verified public-service example</p>
              <h2 id="task-trust-heading">
                {tTrust('verifiedBy', { authority: 'Digital Public Services Authority' })}
              </h2>
              <span>
                {tTrust('license')}: DPSA-IN-2026-0041 ·{' '}
                <Link href={`/${locale}/trust`}>{tTrust('verifyLicense')}</Link>
              </span>
            </div>
          </section>

          <section aria-labelledby="task-faq-heading" className="task-faq">
            <div className="task-section__head">
              <p>Common questions</p>
              <h2 id="task-faq-heading">{tHelp('faqTitle')}</h2>
            </div>
            <div>
              {task.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {relatedTasks.length > 0 ? (
            <section aria-labelledby="related-tasks-heading" className="task-related">
              <div className="task-section__head">
                <p>Continue the journey</p>
                <h2 id="related-tasks-heading">Related services</h2>
              </div>
              <div className="task-related__grid">
                {relatedTasks.map((relatedTask) => (
                  <article key={relatedTask.slug}>
                    <p>{relatedTask.category}</p>
                    <h3>
                      <Link href={`/${locale}/tasks/${relatedTask.slug}`}>{relatedTask.title}</Link>
                    </h3>
                    <span>{relatedTask.shortDescription}</span>
                    <Link href={`/${locale}/tasks/${relatedTask.slug}`}>
                      View service <ArrowRight aria-hidden="true" size={17} />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <section aria-labelledby="task-help-heading" className="task-help">
            <div>
              <p>सहायता · Help</p>
              <h2 id="task-help-heading">{tHelp('stillNeedHelp')}</h2>
            </div>
            <p>
              {tTrust('phone')}: <a href="tel:1800110042">1800-11-0042</a>
            </p>
            <Link className="service-button" href={`/${locale}/help`}>
              {tHelp('contactSupport')}
            </Link>
          </section>
        </div>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>Clear requirements, transparent fees, and a reference you can keep.</p>
          <span>Prepare · Apply · Track</span>
        </div>
      </footer>
    </div>
  );
}
