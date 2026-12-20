import type { ISuccessResponse } from '@/types/globalTypes';

// The ONLY file that talks to the network: a thin wrapper over fetch for json-server.
// Start the API with `npm run api` (db.json on port 3001) or set VITE_API_URL.
const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export const getData = async <T>(endpoint: string): Promise<ISuccessResponse<T>> => {
    const response = await fetch(`${BASE_URL}/${endpoint}`);
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status} ${endpoint}`);
    }
    // json-server answers with the bare resource, so wrap it into the project's envelope.
    return { data: (await response.json()) as T, message: { code: response.status, message: response.statusText } };
};
