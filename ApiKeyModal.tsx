import React, { useState, useEffect } from 'react';
import { KeyIcon, ExternalLinkIcon, Spinner, CheckCircleIcon } from './icons';

interface ApiKeyModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentKey: string;
    onSave: (key: string) => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, currentKey, onSave }) => {
    const [key, setKey] = useState(currentKey);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        setKey(currentKey);
    }, [currentKey, isOpen]);

    if (!isOpen) return null;

    const handleSave = () => {
        setIsSaving(true);
        // Simulate a tiny delay for "premium" feel
        setTimeout(() => {
            onSave(key);
            setIsSaving(false);
            setShowSuccess(true);
            setTimeout(() => {
                setShowSuccess(false);
                onClose();
            }, 1000);
        }, 600);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-fade-in" onClick={onClose}></div>
            <div className="relative w-full max-w-lg glass-strong rounded-2xl shadow-2xl p-6 sm:p-8 animate-fade-in-up border border-slate-700/50">
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg shadow-amber-500/20">
                        <KeyIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-100">Gemini API Configuration</h2>
                        <p className="text-sm text-slate-400">Configure your personal access key.</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <label htmlFor="api-key" className="block text-sm font-medium text-slate-300 mb-2">
                            Gemini API Key
                        </label>
                        <div className="relative">
                            <input
                                id="api-key"
                                type="password"
                                value={key}
                                onChange={(e) => setKey(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 input-focus transition-all pr-12"
                                placeholder="Paste your key here..."
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
                                <KeyIcon className="h-5 w-5" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
                        <h4 className="text-sm font-bold text-slate-200 mb-2 flex items-center gap-2">
                            How to get a key?
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            You can get a free API key from Google AI Studio. This key is stored locally in your browser and never sent to our servers.
                        </p>
                        <a 
                            href="https://aistudio.google.com/app/apikey" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                            Get key from Google AI Studio <ExternalLinkIcon className="h-3 w-3" />
                        </a>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                            onClick={onClose}
                            className="flex-1 px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700 transition-all border border-slate-700/50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isSaving || !key.trim()}
                            className="flex-1 btn-primary py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            {isSaving ? (
                                <Spinner className="h-5 w-5" />
                            ) : showSuccess ? (
                                <><CheckCircleIcon className="h-5 w-5" /> Saved!</>
                            ) : (
                                'Save Configuration'
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
