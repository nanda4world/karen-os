import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-zinc-950 border-r border-zinc-800 p-6">

            <h1 className="text-3xl font-bold mb-10">
                KAREN
            </h1>

            <div className="mb-8">
                <p className="text-xs text-zinc-500 uppercase mb-3">
                    Fitness
                </p>

                <nav className="flex flex-col gap-4">
                    <Link href="/dashboard">Dashboard</Link>
                    <Link href="/weight">Weight</Link>
                    <Link href="/workouts">Workouts</Link>
                    <Link href="/diet">Diet</Link>
                    <Link href="/photos">Photos</Link>
                </nav>
            </div>

            <div>
                <p className="text-xs text-zinc-500 uppercase mb-3">
                    System
                </p>
                <nav className="flex flex-col gap-4">
                    <Link href="/bike">Driving Module</Link>
                </nav>
                <nav className="flex flex-col gap-4">
                    <Link href="/karen-ai">Karen AI</Link>
                </nav>

                <nav className="flex flex-col gap-4">
                    <Link href="/settings">Settings</Link>
                </nav>
            </div>

        </aside>
    );
}