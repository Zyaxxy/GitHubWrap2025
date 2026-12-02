"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { Github } from "lucide-react";

export default function LoginButton() {
    const { data: session } = useSession();

    if (session && session.user) {
        return (
            <div className="flex flex-col items-center gap-2 bg-black/70 border border-accent-lime/40 px-4 py-2 backdrop-blur-sm">
                <p className="text-sm text-accent-lime font-mono">
                    Logged in as @{session.user.username || session.user.name || session.user.email}
                </p>
                <button
                    type="button"
                    onClick={() => signOut()}
                    className="text-xs text-zinc-400 hover:text-white underline cursor-pointer"
                >
                    Sign out
                </button>
            </div>
        );
    }

    return (
        <button
            type="button"
            onClick={() => signIn("github")}
            className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-black transition-all duration-300 bg-white rounded-full hover:bg-accent-cyan hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-cyan cursor-pointer"
        >
            <Github className="w-5 h-5" />
            <span>Unlock Full 2026 Wrapped</span>
            <span className="absolute -top-2.5 -right-3 px-2 py-0.5 text-[10px] font-black text-black bg-accent-lime border border-black rounded-full animate-bounce">
                Private Repos
            </span>
        </button>
    );
}
