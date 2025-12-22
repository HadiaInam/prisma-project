import { auth } from '@/auth';
import prisma from '@/lib/prisma';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import { redirect } from 'next/navigation'
import React from 'react'

const page = async () => {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const [applications, postedJobs] = await Promise.all([
    prisma.application.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        job: {
          include: {
            postedBy: true
          }
        }
      },
      orderBy: {
        appliedAt: "desc"
      }
    }),

    prisma.job.findMany({
      where: {
        postedById: session.user.id,
      },
      include: {
        _count: {
          select: {
            applications: true,
          }
        }
      },
      orderBy: {
        postedAt: 'desc'
      }
    })
  ])
  return (
    <div className='mx-20'>

      <div className="font-bold text-2xl mb-10">Dashboard</div>

      <div className="grid grid-cols-2 gap-6">

        {/* --------POSTED JOBS ---------- */}
        <div className="">

          <div className="flex justify-between">
            <div className="font-bold text-lg mb-4">Posted Jobs</div>
            <Link href={'/jobs/post'} className="text-blue-500">Post New Job</Link>
          </div>

          <div className="">
            {postedJobs.map((job) => (
              <div className="bg-white rounded-md p-5 my-1">

                <div className="flex justify-between">

                  <div className="">
                    <div className="text-xl font-bold ">{job.title}</div>
                    <div className="">{job.company}</div>
                    <div className="text-sm">{job.location} - {job.type}</div>
                    <div className="text-sm mt-5">{formatDistanceToNow(new Date(job.postedAt), {addSuffix: true})}</div>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div className="bg-black text-white rounded-md py-1 px-3">{job._count.applications} applications</div>
                    <Link href={`/jobs/${job.id}`} className=''>View Job &rarr;</Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>


        {/* --------YOUR APPLICATIONS ---------- */}
        <div className="">


        <div className="font-bold text-lg mb-4">Your Applications</div>



          <div className="">
            {applications.map((application) => (
              <div className="bg-white rounded-md p-5 my-1">

                <div className="flex justify-between ">

                  <div className="">
                    <div className="text-xl font-bold ">{application.job.title}</div>
                    <div className="">{application.job.company}</div>
                    <div className="text-sm">{application.job.location} - {application.job.type}</div>
                    <div className="text-sm mt-5">{formatDistanceToNow(new Date(application.job.postedAt), {addSuffix: true})}</div>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div className="bg-black text-white rounded-md py-1 px-3">{application.status}</div>
                    <Link href={`/jobs/${application.job.id}`} className=''>View Job &rarr;</Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>


      </div>


    </div>
  )
}

export default page