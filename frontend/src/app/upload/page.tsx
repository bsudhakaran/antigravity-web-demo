'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';

export default function UploadPage() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;

        setLoading(true);
        setMessage('');

        try {
            const token = localStorage.getItem('token');
            const res = await api.upload('/upload', file, token || undefined);
            setMessage(`Success: ${res.filename}`);
            setFile(null);
        } catch (err: any) {
            setMessage('Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold mb-6">File Upload</h1>
                <form onSubmit={handleUpload} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Select File
                        </label>
                        <input
                            type="file"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                    </div>
                    <Button type="submit" disabled={!file || loading} className="w-full">
                        {loading ? 'Uploading...' : 'Upload'}
                    </Button>
                    {message && (
                        <div className={`text-center text-sm ${message.startsWith('Success') ? 'text-green-600' : 'text-red-600'}`}>
                            {message}
                        </div>
                    )}
                    <Button variant="secondary" className="w-full" onClick={() => router.push('/dashboard')}>
                        Back to Dashboard
                    </Button>
                </form>
            </div>
        </div>
    );
}
