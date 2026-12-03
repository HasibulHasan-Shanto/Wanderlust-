'use client'
import Link from 'next/link';
import React, { useState } from 'react';
import { User } from "lucide-react";
import { signOut, useSession } from '@/lib/auth-client';
import { LogOut, ChevronDown } from 'lucide-react';
import {  useRouter } from 'next/navigation';


const accountLinks = [
    { label: "Log in", href: "/login" },
    { label: "Sign Up", href: "/signup" },
];
const Head = () => {
    const [showProfile, setShowProfile] = useState(false);
    const router = useRouter()
    const {
        data: session,
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = useSession()
    const user = session?.user
    // console.log('here is my user', user);

    const handleLogout = () => {
        signOut();
        setShowProfile(false);
        router.push('/')
    }
    return (


        <div className="relative">

            {user ? (
                <div className="relative inline-flex">
                    <button
                        type="button"
                        onClick={() => setShowProfile(!showProfile)}
                        className="flex items-center gap-2 text-zinc-800 hover:text-cyan-600"
                    >
                        {user.image ? (
                            <img
                                src={user.image}
                                alt={user.name}
                                className="size-10 rounded-full object-cover"
                            />
                        ) : (
                            <div className="flex size-10 items-center justify-center rounded-full bg-cyan-500 text-white font-semibold">
                                {user.name?.charAt(0).toUpperCase() || "U"}
                            </div>
                        )}

                        <span>{user.name}</span>
                        <ChevronDown className="size-4" />
                    </button>

                    {showProfile && (
                        <div className="absolute right-0 top-full z-50 mt-3 w-80 rounded-xl border border-zinc-200 bg-white p-4 shadow-xl">

                            <div className="flex items-center gap-3 border-b border-zinc-100 pb-4">
                                {user.image ? (
                                    <img
                                        src={user.image}
                                        alt={user.name}
                                        className="size-12 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-white font-semibold">
                                        {user.name?.charAt(0).toUpperCase() || "U"}
                                    </div>
                                )}

                                <div className="min-w-0">
                                    <p className="truncate font-semibold text-zinc-800">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-sm text-zinc-500">
                                        {user.email}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 space-y-2">
                                <Link
                                    href="/profile"
                                    onClick={() => setShowProfile(false)}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-700 hover:bg-zinc-100"
                                >
                                    <User className="size-4" />
                                    Profile
                                </Link>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-500 hover:bg-red-50"
                                >
                                    <LogOut className="size-4" />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ) : <div className="flex items-center gap-4">
                {accountLinks.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${link.label === "Sign Up"
                                ? "bg-cyan-500 text-white hover:bg-cyan-600"
                                : "text-zinc-700 hover:text-cyan-600"
                            }`}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>}

        </div>


    );
};

export default Head;