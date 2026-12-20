import { useEffect, useRef, type MouseEvent } from 'react';
import Icon from '@/components/ui/Icon';

interface ITrailerDialogProps {
    title: string;
    videoTitle: string;
    duration: string;
    src: string;
    onClose: () => void;
}

const TrailerDialog = ({ title, videoTitle, duration, src, onClose }: ITrailerDialogProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    });

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        // React does not delegate the native `cancel` event (Escape), so subscribe directly.
        const handleCancel = (event: Event) => {
            event.preventDefault();
            dialog.close();
            onCloseRef.current();
        };
        dialog.addEventListener('cancel', handleCancel);
        if (!dialog.open) dialog.showModal();
        return () => {
            dialog.removeEventListener('cancel', handleCancel);
            if (dialog.open) dialog.close();
        };
    }, []);

    const close = () => {
        dialogRef.current?.close();
        onClose();
    };

    const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === dialogRef.current) close();
    };

    return (
        <dialog
            ref={dialogRef}
            onClick={handleBackdropClick}
            aria-label={`${title} trailer`}
            className="m-auto w-[min(960px,calc(100%-2rem))] max-w-none rounded-lg bg-surface p-0 text-white backdrop:bg-black/85"
        >
            <div className="flex items-center justify-between gap-4 px-4 py-3">
                <div className="min-w-0">
                    <h2 className="truncate text-lg leading-6 font-bold">{title}</h2>
                    <p className="truncate text-sm text-muted">
                        {videoTitle} <span className="ms-1">{duration}</span>
                    </p>
                </div>
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close trailer"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10"
                >
                    <Icon name="close" size={24} />
                </button>
            </div>
            <video src={src} controls autoPlay playsInline className="aspect-video w-full bg-black" />
        </dialog>
    );
};

export default TrailerDialog;
