import Tasks from "@/components/Tasks";
import Topics from "@/components/Tasks";
import Image from "next/image";
import { Suspense } from 'react'

export default function Home() {
    return (
        <main className="max-w-7xl mx-auto w-full p-2">
            <Suspense 
                fallback={
                    <p>Loading tasks...</p>
                }
            >
                <Tasks />
            </Suspense>
        </main>
  )
}
