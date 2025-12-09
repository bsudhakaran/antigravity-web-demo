'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { api } from '@/lib/api';

interface Item {
    id: number;
    name: string;
    description: string;
    date: string;
}

export default function DashboardPage() {
    const router = useRouter();
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newItem, setNewItem] = useState({ name: '', description: '', date: '' });

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
            return;
        }
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await api.get('/items');
            setItems(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        router.push('/login');
    };

    const handleAddItem = async () => {
        try {
            await api.post('/items', newItem);
            setIsModalOpen(false);
            setNewItem({ name: '', description: '', date: '' });
            fetchItems();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteItem = async (id: number) => {
        if (!confirm('Are you sure?')) return;
        try {
            await api.delete(`/items/${id}`);
            fetchItems();
        } catch (err) {
            console.error(err);
        }
    };

    const columns = [
        { header: 'ID', accessor: 'id' as keyof Item },
        { header: 'Name', accessor: 'name' as keyof Item },
        { header: 'Description', accessor: 'description' as keyof Item },
        { header: 'Date', accessor: 'date' as keyof Item },
        {
            header: 'Actions',
            accessor: (item: Item) => (
                <Button variant="danger" size="sm" onClick={() => handleDeleteItem(item.id)}>
                    Delete
                </Button>
            ),
        },
    ];

    if (loading) return <div className="p-8">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <div className="space-x-4">
                        <Button onClick={() => setIsModalOpen(true)}>Add Item</Button>
                        <Button variant="secondary" onClick={handleLogout}>Logout</Button>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <Table data={items} columns={columns} keyExtractor={(item) => item.id} />
                </div>

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Add New Item"
                    footer={
                        <>
                            <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="mr-2">
                                Cancel
                            </Button>
                            <Button onClick={handleAddItem}>Save</Button>
                        </>
                    }
                >
                    <div className="space-y-4">
                        <Input
                            label="Name"
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                        />
                        <Input
                            label="Description"
                            value={newItem.description}
                            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                        />
                        <Input
                            label="Date"
                            type="date"
                            value={newItem.date}
                            onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
                        />
                    </div>
                </Modal>
            </div>
        </div>
    );
}
