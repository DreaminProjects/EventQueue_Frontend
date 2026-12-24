import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { AlertCircle, Inbox, RefreshCw } from 'lucide-react';

// Shared empty/error states: every dead end offers the next step
// (Peak-End + Zeigarnik), with one consistent look (Similarity/Common Region).
export const EmptyState = ({ title, message, actionLabel, actionTo }) => (
  <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
    <Inbox className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
    <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
    {message && <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{message}</p>}
    {actionLabel && actionTo && (
      <Link
        to={actionTo}
        className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-hover"
      >
        {actionLabel}
      </Link>
    )}
  </div>
);

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  message: PropTypes.string,
  actionLabel: PropTypes.string,
  actionTo: PropTypes.string,
};

export const ErrorState = ({ title = 'Something went wrong', message, onRetry }) => (
  <div
    role="alert"
    className="rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center"
  >
    <AlertCircle className="mx-auto h-10 w-10 text-red-600" aria-hidden="true" />
    <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
    <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
      {message || 'We could not load this right now. Check your connection and try again.'}
    </p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-slate-800"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Try again
      </button>
    )}
  </div>
);

ErrorState.propTypes = {
  title: PropTypes.string,
  message: PropTypes.string,
  onRetry: PropTypes.func,
};
