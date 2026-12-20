import { useRouteError } from 'react-router';

/** Shown when a route throws, most often because json-server is not running. */
const ErrorPage = () => {
    const error = useRouteError();
    const detail = error instanceof Error ? error.message : 'Unknown error';

    return (
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
            <h1 className="text-3xl font-bold">Could not load data</h1>
            <p className="mt-3 text-muted">Make sure the API is running: <code className="rounded bg-surface px-2 py-1">npm run api</code></p>
            <p className="mt-2 text-xs text-muted">{detail}</p>
            <button type="button" onClick={() => window.location.reload()} className="mt-6 rounded bg-accent px-6 py-2 font-bold text-black hover:brightness-110">
                Try again
            </button>
        </div>
    );
};

export default ErrorPage;
