// app/page.tsx
import Link from "next/link";
import { prisma } from "../../lib/prisma";

export default async function Home() {
  // беремо 3 останні вакансії
  const jobs = await prisma.job.findMany({
    orderBy: { postedAt: "desc" },
    take: 3,
    select: {
      id: true,
      title: true,
      company: true,
      location: true,
      type: true,
      description: true,
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* HERO */}
        <section className="bg-white border border-gray-200 shadow-sm rounded-2xl p-10 sm:p-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
            Find Your Dream Job
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Discover thousands of job opportunities with top companies
          </p>
          <div className="mt-8">
            <Link
              href="/jobs"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Browse Jobs
            </Link>
          </div>
        </section>

        {/* RECENT JOBS */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900">Recent Jobs</h2>

          {jobs.length ? (
            <>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 hover:shadow-md transition"
                  >
                    <h3 className="text-lg font-semibold text-gray-900">
                      {job.title}
                    </h3>
                    <p className="text-gray-600 mt-1">{job.company}</p>

                    <div className="mt-2 flex items-center gap-3 text-sm text-gray-500">
                      <span>{job.location}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300" />
                      <span>{job.type}</span>
                    </div>

                    <p className="mt-4 text-gray-600 overflow-hidden text-ellipsis whitespace-nowrap">
                      {job.description}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={`/jobs/${job.id}`}
                        className="text-indigo-600 hover:text-indigo-700 font-medium"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link
                  href="/jobs"
                  className="text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  View All Jobs →
                </Link>
              </div>
            </>
          ) : (
            <p className="mt-4 text-gray-500">
              No jobs yet. Check back later.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
