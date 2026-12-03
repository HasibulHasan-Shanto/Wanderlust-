'use client'
import React from 'react';
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import {
    Trash2,
} from "lucide-react";
import { useRouter } from 'next/navigation';
const DeleteDestination = ({ destination }) => {
    const router = useRouter()
    const handleDelete = async (_id) => {
        const res = await fetch(`https://wonderlust-drab.vercel.app/add-destinations/${_id}`, {
            method: 'DELETE'
        })
        const afterDelete = await res.json()
        console.log('delete done find', afterDelete);
        if (afterDelete.deletedCount > 0) {
            router.push('/destinations');
        }
    }
    return (
        <div>
            <Button
                onClick={() => handleDelete(destination._id)}
                variant="outline"
                nativeButton={true}
                className="border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600"
            >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
            </Button>
        </div>
    );
};

export default DeleteDestination;