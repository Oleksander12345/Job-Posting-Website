import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
import { prisma } from "../../../../lib/prisma";

export async function POST(request: Request) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const data = await request.json()
        const job = await prisma.job.create({
            data: {
                ...data,
                // postedById: session?.user?.id,
                postedId: session.user.id
            }
        })

        return NextResponse.json(job, { status: 201 })
    } catch(err) {
        console.error("Error creating job ", err)
        return new Response("internal server error", {status: 500})
    }
}

export async function GET() {
    
    try {
        const jobs = await prisma.job.findMany({
            orderBy: {
                postedAt: "desc"
            }
        })

        return NextResponse.json(jobs, { status: 201 })
    } catch(err) {
        console.error("Error creating job ", err)
        return new Response("internal server error", {status: 500})
    }
}

