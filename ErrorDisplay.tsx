import React from 'react';
import { ErrorIcon } from './icons';

interface ErrorDisplayProps {
    message: string | null | undefined;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
    if (!message) {
        return null;
    }

    return (
        <div className="bg-red-900/20 border border-red-700/50 text-red-300 text-sm rounded-lg p-3 flex items-center gap-3 my-2 animate-fade-in" role="alert">
            <ErrorIcon className="h-5 w-5 flex-shrink-0" />
            <p>{message}</p>
        </div>
    );
};
