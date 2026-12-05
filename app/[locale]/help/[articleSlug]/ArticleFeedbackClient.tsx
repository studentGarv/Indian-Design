'use client';

import { useState } from 'react';
import { Check, Printer } from 'lucide-react';

export function ArticleFeedbackClient() {
  const [helpful, setHelpful] = useState<'yes' | 'no' | null>(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="help-feedback">
      <button type="button" className="help-print-button" onClick={() => window.print()}>
        <Printer aria-hidden="true" size={18} />
        Print or save as PDF
      </button>

      <section className="help-feedback__panel" aria-labelledby="feedback-heading">
        <div className="help-feedback__heading">
          <p>Your experience</p>
          <h2 id="feedback-heading">Was this guide helpful?</h2>
        </div>

        {submitted ? (
          <div className="help-feedback__success" role="status">
            <span aria-hidden="true">
              <Check size={20} />
            </span>
            <p>
              <strong>Thank you for your feedback.</strong>
              Your response will help improve this guidance.
            </p>
          </div>
        ) : (
          <form
            aria-labelledby="feedback-heading"
            onSubmit={(event) => {
              event.preventDefault();
              if (helpful) setSubmitted(true);
            }}
          >
            <fieldset>
              <legend>Did this guide answer your question?</legend>
              <div className="help-feedback__choices">
                <label>
                  <input
                    type="radio"
                    name="helpful"
                    value="yes"
                    checked={helpful === 'yes'}
                    onChange={() => setHelpful('yes')}
                    required
                  />
                  <span>
                    <strong>Yes</strong>I know what to do next
                  </span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="helpful"
                    value="no"
                    checked={helpful === 'no'}
                    onChange={() => setHelpful('no')}
                    required
                  />
                  <span>
                    <strong>No</strong>I still need an answer
                  </span>
                </label>
              </div>
            </fieldset>

            {helpful ? (
              <div className="help-feedback__comment">
                <label htmlFor="article-feedback-comment">Tell us more (optional)</label>
                <p id="article-feedback-hint">
                  Do not include names, identity numbers, payment details, or passwords.
                </p>
                <textarea
                  id="article-feedback-comment"
                  name="comment"
                  rows={4}
                  maxLength={500}
                  value={comment}
                  aria-describedby="article-feedback-hint"
                  onChange={(event) => setComment(event.target.value)}
                />
                <div>
                  <span>{comment.length}/500</span>
                  <button type="submit">Send feedback</button>
                </div>
              </div>
            ) : null}
          </form>
        )}
      </section>
    </div>
  );
}
