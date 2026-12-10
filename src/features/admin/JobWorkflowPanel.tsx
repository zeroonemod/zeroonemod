import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Check, Copy, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { NoticeLine, type Notice } from '@/components/ui/Alert';
import { Button, buttonClasses } from '@/components/ui/Button';
import { ConfirmButton } from '@/components/ui/ConfirmButton';
import { TextArea, TextInput } from '@/components/ui/FormField';
import { SelectInput } from '@/components/ui/Select';
import { callFunction, errorMessage } from '@/lib/api';
import { copyText } from '@/lib/clipboard';
import { Panel } from '@/features/admin/adminShared';
import { runRpc, SecureLinkActions, StatusControl } from '@/features/admin/adminJobPanels';
import { FileDownloadList, FileUploader } from '@/features/jobs/JobFileActions';
import { formatDate, formatDateTime, formatMoney } from '@/features/jobs/jobFormat';
import {
  customerName,
  PAYMENT_METHOD_LABELS,
  PAYMENT_METHODS,
  type JobEventRow,
  type JobFileRow,
  type JobRow,
  type PaymentMethod,
} from '@/features/jobs/jobTypes';

interface JobWorkflowPanelProps {
  job: JobRow;
  completed: JobFileRow[];
  /** Activity log, used to know the amount of the payment link that was sent. */
  events: JobEventRow[];
  onChanged: () => void;
}

type StepState = 'done' | 'current' | 'next';

/**
 * The admin's whole job flow in one place: 1 price, 2 payment, 3 delivery.
 * Only the current step shows its controls; finished steps collapse into one line.
 * The status follows automatically (price → Quotation Sent, paid → In Progress, sent → Delivered).
 */
export function JobWorkflowPanel({ job, completed, events, onChanged }: JobWorkflowPanelProps) {
  const priced = job.quote_amount !== null;
  const paid = job.payment_status === 'paid';
  const delivered = job.status === 'Delivered';

  const priceState: StepState = priced ? 'done' : 'current';
  const payState: StepState = paid ? 'done' : priced ? 'current' : 'next';
  const deliverState: StepState = delivered ? 'done' : paid ? 'current' : 'next';

  return (
    <Panel title="Job progress">
      <ol className="flex flex-col">
        <Step number={1} title="Price" state={priceState} editable={!paid} summary={priced ? formatMoney(job.quote_amount ?? 0, job.quote_currency) : undefined}>
          <PriceStep job={job} onChanged={onChanged} />
        </Step>
        <Step
          number={2}
          title="Payment"
          state={payState}
          summary={paid ? `Paid${job.paid_at ? ` ${formatDate(job.paid_at)}` : ''}${job.payment_method ? ` · ${PAYMENT_METHOD_LABELS[job.payment_method]}` : ''}` : undefined}
        >
          <PaymentStep job={job} events={events} onChanged={onChanged} />
        </Step>
        <Step
          number={3}
          title="Delivery"
          state={deliverState}
          last
          summary={delivered ? `Sent${job.delivered_at ? ` ${formatDateTime(job.delivered_at)}` : ''}` : undefined}
        >
          <DeliveryStep job={job} completed={completed} onChanged={onChanged} />
        </Step>
      </ol>

      {/* After delivery, customers without an account still need the secure link. */}
      {delivered && !job.user_id && <SecureLinkActions job={job} completed={completed} ready />}

      <details className="group mt-6 border-t border-white/[0.08] pt-4">
        <summary className="cursor-pointer list-none text-sm text-neutral-400 transition-colors hover:text-white">
          <span className="underline underline-offset-4">Change status manually</span>
          <span className="ml-2 text-neutral-500">Now: {job.status}</span>
        </summary>
        <div className="mt-4">
          <p className="mb-4 text-xs leading-relaxed text-neutral-500">
            Only for special cases. The steps above set the status by themselves.
          </p>
          <StatusControl key={job.updated_at} job={job} onChanged={onChanged} />
        </div>
      </details>
    </Panel>
  );
}

/* ------------------------------------------------------------------- layout */

function Step({
  number,
  title,
  state,
  summary,
  last = false,
  editable = false,
  children,
}: {
  number: number;
  title: string;
  state: StepState;
  summary?: string;
  last?: boolean;
  /** A finished step that can be reopened (the price, until the job is paid). */
  editable?: boolean;
  children: ReactNode;
}) {
  const [editing, setEditing] = useState(false);
  const open = state === 'current' || editing;
  const badge =
    state === 'done'
      ? 'border-emerald-500 bg-emerald-500 text-white'
      : state === 'current'
        ? 'border-brand-500 bg-brand-500/10 text-brand-400'
        : 'border-white/15 text-neutral-500';

  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {!last && <span className="absolute left-[15px] top-9 h-[calc(100%-2.25rem)] w-px bg-white/10" aria-hidden="true" />}
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${badge}`}>
        {state === 'done' ? <Check className="h-4 w-4" aria-hidden="true" /> : number}
      </span>
      <div className="min-w-0 flex-1 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className={`text-sm font-semibold ${state === 'next' ? 'text-neutral-500' : 'text-white'}`}>
            {title}
            {summary && <span className="ml-2 font-normal text-neutral-300">{summary}</span>}
          </p>
          {state === 'done' && editable && (
            <button type="button" onClick={() => setEditing((v) => !v)} className="text-xs text-neutral-400 underline underline-offset-4 hover:text-white">
              {editing ? 'Close' : 'Change'}
            </button>
          )}
        </div>
        {open && <div className="mt-4">{children}</div>}
      </div>
    </li>
  );
}

/* -------------------------------------------------------------------- price */

function PriceStep({ job, onChanged }: { job: JobRow; onChanged: () => void }) {
  const paid = job.payment_status === 'paid';
  const [amount, setAmount] = useState(job.quote_amount !== null ? String(job.quote_amount) : '');
  const [note, setNote] = useState(job.quote_notes ?? '');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = Number(amount.replace(',', '.'));
    if (!Number.isFinite(value) || value <= 0) return setNotice({ tone: 'error', text: 'Enter the price, for example 150.' });
    setBusy(true);
    setNotice(null);
    try {
      // The customer is emailed once, with the price, this note and the payment link (step 2).
      await runRpc('admin_send_quotation', { p_job: job.id, p_amount: value, p_currency: 'EUR', p_notes: note.trim() });
      onChanged();
    } catch (error) {
      setNotice({ tone: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  };

  if (paid) return <p className="text-xs text-neutral-500">The job is paid, so the price is locked.</p>;

  return (
    <form onSubmit={save} noValidate className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="sm:w-48">
          <TextInput id="job-price" label="Price (EUR)" inputMode="decimal" placeholder="e.g. 150" value={amount} onChange={(event) => setAmount(event.target.value)} />
        </div>
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          Save price
        </Button>
      </div>
      <TextArea
        id="job-price-note"
        label="Note to the customer"
        optional
        hint="Shown with the price in the payment email and in the customer's account, for example what is included."
        maxLength={3000}
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />
      <NoticeLine notice={notice} />
    </form>
  );
}

/* ------------------------------------------------------------------ payment */

/** Amount of the newest Stripe link, from the activity log, to warn when the price changed after it was sent. */
function latestLinkAmount(events: JobEventRow[]): number | null {
  const event = events.find((item) => item.action === 'stripe_link_created');
  const amount = Number((event?.details as { amount?: unknown } | undefined)?.amount);
  return Number.isFinite(amount) ? amount : null;
}

/** Result of the last link creation, kept across the panel refresh that follows it. */
const pendingNotice = new Map<string, Notice>();

function PaymentStep({ job, events, onChanged }: { job: JobRow; events: JobEventRow[]; onChanged: () => void }) {
  const [method, setMethod] = useState<PaymentMethod>(job.payment_method ?? 'bank_transfer');
  const [busy, setBusy] = useState<'link' | 'email' | 'paid' | null>(null);
  const [notice, setNotice] = useState<Notice>(() => pendingNotice.get(job.id) ?? null);
  useEffect(() => {
    // Shown once: clear it a moment after the refreshed panel has picked it up.
    const timer = window.setTimeout(() => pendingNotice.delete(job.id), 2000);
    return () => window.clearTimeout(timer);
  }, [job.id]);
  const email = job.customer_email;
  const phone = job.customer_phone;
  const price = formatMoney(job.quote_amount ?? 0, job.quote_currency);
  const link = job.payment_link;
  const linkAmount = latestLinkAmount(events);
  const outdated = Boolean(link) && linkAmount !== null && linkAmount !== Number(job.quote_amount);
  const name = job.customer_first_name ? ` ${job.customer_first_name}` : '';
  const whatsappText = link ? `Hello${name}, the price for your file ${job.reference} is ${price}. You can pay securely by card or PayPal here: ${link}` : '';

  const emailLink = async (): Promise<Notice> => {
    if (!email) return { tone: 'success', text: 'Payment link ready. This customer has no email: send it by WhatsApp or copy it.' };
    const result = await callFunction<{ sent?: boolean }>('notify', { jobId: job.id, event: 'payment_link' });
    return result.sent
      ? { tone: 'success', text: `Payment link emailed to ${email}.` }
      : { tone: 'error', text: 'The link is ready but the email was not sent. Copy the link or use WhatsApp.' };
  };

  const createLink = async () => {
    setBusy('link');
    setNotice(null);
    try {
      await callFunction('stripe-payment-link', { jobId: job.id });
      const result = await emailLink();
      pendingNotice.set(job.id, result);
      setNotice(result);
      onChanged();
    } catch (error) {
      setNotice({ tone: 'error', text: errorMessage(error) });
    } finally {
      setBusy(null);
    }
  };

  const resend = async () => {
    setBusy('email');
    setNotice(null);
    try {
      setNotice(await emailLink());
    } catch (error) {
      setNotice({ tone: 'error', text: errorMessage(error) });
    } finally {
      setBusy(null);
    }
  };

  const copyLink = async () => {
    if (!link) return;
    setNotice((await copyText(link)) ? { tone: 'success', text: 'Payment link copied.' } : { tone: 'error', text: 'Could not copy. Please try again.' });
  };

  const markPaid = async () => {
    setBusy('paid');
    setNotice(null);
    try {
      await runRpc('admin_mark_paid', {
        p_job: job.id,
        p_amount: job.quote_amount,
        p_currency: job.quote_currency ?? 'EUR',
        p_method: method,
        p_reference: '',
        p_paid_at: new Date().toISOString(),
      });
      onChanged();
    } catch (error) {
      setNotice({ tone: 'error', text: errorMessage(error) });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {!link || outdated ? (
        <div className="flex flex-col gap-3">
          {outdated && (
            <p className="rounded-lg border border-brand-500/40 bg-brand-500/[0.06] px-3 py-2 text-xs leading-relaxed text-neutral-200">
              The current link is for {formatMoney(linkAmount ?? 0, job.quote_currency)}, but the price is now {price}. Create a new link: the old one stops working.
            </p>
          )}
          <Button onClick={createLink} disabled={busy !== null} className="w-full sm:w-auto sm:self-start">
            {busy === 'link' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
            {email ? `Send payment link · ${price}` : `Create payment link · ${price}`}
          </Button>
          <p className="text-xs leading-relaxed text-neutral-500">
            Creates a secure Stripe page for {price} (card, PayPal, Apple Pay, Google Pay){email ? ` and emails it to ${email}` : ''}. The job turns Paid by itself when the customer pays, and Stripe emails the invoice.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-neutral-200">
            Payment link sent for <span className="font-semibold text-white">{price}</span>. Waiting for the customer to pay.
          </p>
          <p className="truncate rounded-lg border border-white/10 bg-surface-sunken px-3 py-2 font-mono text-xs text-neutral-400" title={link}>
            {link}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={copyLink}>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy link
            </Button>
            {phone && (
              <a
                href={`https://wa.me/${phone.replace(/\D/g, '').replace(/^00/, '')}?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('secondary', 'sm')}
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            )}
            {email && (
              <Button variant="secondary" size="sm" onClick={resend} disabled={busy !== null}>
                {busy === 'email' ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Mail className="h-3.5 w-3.5" aria-hidden="true" />}
                Email again
              </Button>
            )}
          </div>
          <p className="text-xs text-neutral-500">The job turns Paid by itself when the customer pays.</p>
        </div>
      )}

      <NoticeLine notice={notice} />

      <details className="border-t border-white/[0.06] pt-4">
        <summary className="cursor-pointer list-none text-sm text-neutral-400 underline underline-offset-4 hover:text-white">Paid another way? (bank transfer, partner)</summary>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="sm:w-48">
            <SelectInput id="paid-method" label="Paid by" value={method} onChange={(event) => setMethod(event.target.value as PaymentMethod)} options={PAYMENT_METHODS} />
          </div>
          <ConfirmButton
            variant="secondary"
            size="md"
            busy={busy === 'paid'}
            message={`Mark ${job.reference} as paid: ${price}, ${PAYMENT_METHOD_LABELS[method]}?`}
            confirmLabel="Yes, mark as paid"
            onConfirm={markPaid}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            Mark as paid · {price}
          </ConfirmButton>
        </div>
      </details>
    </div>
  );
}

/* ----------------------------------------------------------------- delivery */

function DeliveryStep({ job, completed, onChanged }: Omit<JobWorkflowPanelProps, 'events'>) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [note, setNote] = useState('');
  const hasFile = completed.length > 0;
  const hasAccount = Boolean(job.user_id);
  const canEmail = hasAccount || Boolean(job.customer_email);

  const send = async () => {
    setBusy(true);
    setNotice(null);
    try {
      await runRpc('admin_set_job_status', { p_job: job.id, p_status: 'Delivered' });
      // Account holders download from their dashboard; others get the secure link by email.
      // The job is delivered even if the email fails, so a failed email must not stop the refresh.
      await callFunction('notify', { jobId: job.id, event: hasAccount ? 'delivered' : 'download_link', note: note.trim() }).catch((error) =>
        console.warn('delivery email not sent', error),
      );
      onChanged();
    } catch (error) {
      setNotice({ tone: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {hasFile && <FileDownloadList files={completed} emptyText="" showDate />}
      <FileUploader
        jobId={job.id}
        reference={job.reference}
        kind="completed"
        title={hasFile ? 'Add another file' : 'Upload the completed file'}
        description="The customer receives it when you press Send."
        onUploaded={onChanged}
      />
      {canEmail && (
        <TextArea
          id="delivery-note"
          label="Message to the customer"
          optional
          hint="Added to the email that goes with the file, after “Note from ZEROONEMOD:”."
          maxLength={1000}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      )}
      <NoticeLine notice={notice} />
      <ConfirmButton
        variant="primary"
        size="md"
        busy={busy}
        disabled={!hasFile}
        className="w-full sm:w-auto sm:self-start"
        message={
          hasAccount
            ? `Send the completed file of ${job.reference} to ${customerName(job)}? They can download it from their account and receive an email.`
            : `Send the completed file of ${job.reference}? We email ${job.customer_email ?? 'the customer'} a secure download link (valid 7 days).`
        }
        confirmLabel="Yes, send"
        onConfirm={send}
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send file to customer
      </ConfirmButton>
      {!hasFile && <p className="text-xs text-neutral-500">Upload the completed file first.</p>}
    </div>
  );
}
