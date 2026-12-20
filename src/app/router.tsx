import { createBrowserRouter } from 'react-router';
import MainLayout from '@/components/layouts/MainLayout';
import ErrorPage from '@/pages/ErrorPage';

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        ErrorBoundary: ErrorPage,
        children: [
            { index: true, lazy: async () => ({ Component: (await import('@/pages/HomePage')).default }) },
            ...['find', 'watchlist', 'signin', 'title/:id', '*'].map((path) => ({
                path,
                lazy: async () => ({ Component: (await import('@/pages/PlaceholderPage')).default }),
            })),
        ],
    },
]);
