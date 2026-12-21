import 'vite/client';

declare global {
    interface Window {
        worker: Worker,
    }
}

export {};
