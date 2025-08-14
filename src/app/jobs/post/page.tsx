'use client'

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function PostJobPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: String(formData.get("title") || ""),
      company: String(formData.get("company") || ""),
      location: String(formData.get("location") || ""),
      type: String(formData.get("type") || ""),
      description: String(formData.get("description") || ""),
      salary: formData.get("salary") ? String(formData.get("salary")) : null,
    };

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.status === 401) {
        router.push("/auth/signin");
        return;
      }
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `Request failed with ${res.status}`);
      }
      router.push("/jobs");
    } catch (err: unknown) {
        let message = "Failed to post job";
        if (err instanceof Error) {
            message = err.message;
        } else {
            message = String(err);
        }
        setError(message);
    } finally {
      setSubmitting(false);
    }
  }
    
    return(
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Post a Job</h1>
             <form className="space-y-6" onSubmit={handleSubmit}>
                {error && (
                <div className="rounded-md bg-red-50 p-3 text-sm text-red-700 border border-red-200">
                    {error}
                </div>
                )}
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Job Title</label>
                    <input type="text"
                     name="title"
                     id="title"
                     required
                     className="mt-1 block w-full border text-black border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-50"
                    />
                </div>

                <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700">Compamy</label>
                    <input type="text"
                     name="company"
                     id="company"
                     required
                     className="mt-1 block w-full border text-black border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-50"
                    />
                </div>

                <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                    <input type="text"
                     name="location"
                     id="location"
                     required
                     className="mt-1 block w-full border text-black border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-50"
                    />
                </div>

                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Jobs Type</label>
                    <select
                     name="type"
                     id="type"
                     required
                     className="mt-1 text-black block w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-50"
                    >
                        <option value="">Select a type</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Intership">Intership</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700">Jobs Type</label>
                    <textarea
                     name="description"
                     id="description"
                     rows={6}
                     required
                     className="mt-1 block w-full border text-black border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-50"
                    />
                </div>

                <div>
                    <label htmlFor="salary" className="block text-sm font-medium text-gray-700">Salary(optional)</label>
                    <input type="text"
                     name="salary"
                     id="salary"
                     placeholder="e.g, $80,000 - $100,000"
                     className="mt-1 block w-full text-black border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-50"
                    />
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed transition duration-200"
                >
                {submitting ? "Posting..." : "Post Job"}
                </button>
            </form>
        </div>
    )
}

