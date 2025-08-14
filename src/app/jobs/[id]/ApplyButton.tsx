"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

export default function ApplyButton({jobId}: {jobId: string}) {
    const {data: session, status} = useSession()
    const [error, setError] = useState("")
    const [applicationStatus, setApplicationStatus] = useState<"idle" | "success" | "error">('idle')
    const router = useRouter()
    async function handleApply() {
        if(!session) {
            router.push("/auth/signin")
            return
        }
            setError("")
            setApplicationStatus("idle")
        try {
            const response = await fetch(`/api/jobs/${jobId}/apply`, {
                method: "POST",
            })
            console.log(response)
            setApplicationStatus("success")
        } catch(err) {
            if(err instanceof Error) {
               setError(err.message) 
            } else {
                setError("Failed to apply the job")
            }
            setApplicationStatus("error")
        }
    }

    if(status === "loading") {
        return <button className="w-full bg-indigo-600 text-white px-6 py-3 rounder-md opacity-50 cursor-not-allowed" disabled>Loading...</button>
    }

    if(applicationStatus === 'success') {
        return(
            <div className="text-center">
                <p className="text-green-600 font-medium mb-4">Application submitted successfully</p>
                <Link className="text-indigo-600 font-medium hover:text-indigo-700" href={`/dashboard`}>View your applications page</Link>
            </div>
        )
    }

    return(
        <>
            <button className="w-full bg-indigo-600 text-white px-6 py-3 rounder-md hover:text-indigo-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
             onClick={handleApply}>Apply for this position</button>
            {applicationStatus === "error" && <p className="mt-2 text-red-600 text-center">{error}</p>}
        </>
    )
}