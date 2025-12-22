import ApplyButton from '@/components/ApplyButton'
import prisma from '@/lib/prisma'
import { formatDistanceToNow } from 'date-fns'
import Link from 'next/link'
import { notFound } from 'next/navigation'

const page = async({params}: {params: Promise<{id: string}>}) => {

    const jobId = (await params).id
    const job = await prisma.job.findUnique({
        where: {id: jobId},
        include: {postedBy: true}
    })

    if (!job){
      notFound()
    }


  return job && (
    <div>
        <div className="bg-white mx-20 p-10">
          <Link href={'/jobs'} className="text-blue-500">&larr; Back to Jobs</Link>
          <div className="flex justify-between">
            <div className="">
              <div className="mt-10 mb-1 font-bold text-2xl">{job.title} - {job.type}</div>
              <div className="mb-1">{job.company} - {job.location}</div>
              <div className="text-sm ">Posted by {job.postedBy.name} . {formatDistanceToNow(new Date(job.postedAt), {addSuffix: true})}</div>
            </div>
            <ApplyButton jobId={job.id}/>
          </div>
          <hr className='text-gray-300 my-5' />
          <div className="mb-2">Salary: {job.salary}</div>
          <div className="font-bold my-5">Job Description</div>
          <div className="">{job.description}</div>
          <hr className='text-gray-300 mt-5' />
        </div>
    </div>
  )
}

export default page