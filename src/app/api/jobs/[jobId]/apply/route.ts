import { NextResponse } from "next/server";
import { auth } from "../../../../../../auth";
import { prisma } from "../../../../../../lib/prisma";

export async function POST(request: Request, {params}: {params: Promise<{jobId: string}>}) {
    const session = await auth()
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const jobId = (await params).jobId
        const job = await prisma.job.findUnique({
            where: {id: jobId}
        })
        if(!job) {
            return new NextResponse('Job not found', {status: 404} )
        }

        const existingApplication = await prisma.application.findFirst({
            where: {
                jobId: jobId,
                userId: session.user.id
            }
        })

        if(existingApplication) {
            return new NextResponse('You already have applied', {status: 400} )
        }

        const application = await prisma.application.create({
            data: {
                jobId: jobId,
                userId: session.user.id,
                status: "PENDING"
            }
        })

        return NextResponse.json(application, { status: 201 })
    } catch(err) {
        console.error("Error creating job ", err)
        return new Response("internal server error", {status: 500})
    }
}