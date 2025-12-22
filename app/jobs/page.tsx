import prisma from '@/lib/prisma'
import Link from 'next/link';
import { FormEvent } from 'react';

const page = async ({searchParams}: {searchParams: Promise<{[key:string]: string | string[] | undefined}>}) => {

  const {q, type, location} = await searchParams;
  const query = q as string | undefined
  const searchType = type as string | undefined
  const jobLocation = location as string | undefined
  const jobs = await prisma.job.findMany({
    
    where: {
      AND: [
        query ? {
          OR: [{title: {contains: query, mode: "insensitive"}}, {company: {contains: query, mode: "insensitive"}}, {description: {contains: query, mode: "insensitive"}}],
        }: {},

        searchType ? {type:searchType}: {},

        jobLocation ? {location:{contains: jobLocation, mode:"insensitive"}}: {},

      ]
    },
    
    orderBy: { postedAt: "desc"},
     include: {postedBy: true}})

  return (
    <div className='mx-20'>
      
      {/* -------- TOP SECTION ---------- */}
      <div className="bg-white rounded-md p-8">

        
        <form action="" className='flex flex-col' >
          <div className="flex justify-between"><span className="mb-3 font-bold text-2xl">Find Jobs</span><Link href={'/jobs'} className="mb-3 text-sm text-blue-500">Reset Filters</Link></div>
          {/* -------- FILTERS ---------- */}
          <div className="grid grid-cols-3 gap-3">
            <input name='q' type="text" placeholder='Search Jobs...' className='border border-gray-300 rounded-md px-4 py-1'/>

            <div className="flex flex-col relative">
              <select name="type" id="" className='appearance-none bg-white border border-gray-300 rounded-md px-4 py-1'>
                  <option value="Full-Time" className="">Full-Time</option>
                  <option value="Part-Time" className="">Part-Time</option>
                <option value="Internship" className="">Internship</option>
                <option value="Co-op" className="">Co-op</option>
                <option value="Contract" className="">Contract</option>
              </select>
            <div className="rotate-180 absolute top-1 right-3 ">^</div>
            </div>
            <input name='location' type="text" placeholder='Location' className='border border-gray-300 rounded-md px-4 py-1'/>
          </div>
          {/* -------- SEARCH ---------- */}
          <button type='submit' className='bg-black text-white cursor-pointer text-center rounded-md w-full py-1 mt-3'>Search</button>
        </form>
        
      </div>

      {/* --------- JOBS -------- */}
      <div className="flex flex-col gap-3 mt-3">
        {jobs.map((job, key) => (
          <div className="grid grid-cols-2 bg-white rounded-md p-8" key={key}>
            {/* ----------Left Side ---------*/}
            <div className="flex flex-col items-start">
              <div className="font-bold text-xl">{job.title}</div>
              <div className="">{job.company}</div>
              <div className="font-bold text-sm">{job.location} - {job.type}</div>
              <div className="line-clamp-2 text-sm mt-4">{job.description}</div>
              <div className="text-sm mt-4">Posted by <span className='font-bold'>{job.postedBy.name}</span></div>
            </div>

            {/* ----------Right Side ---------*/}
            <div className="flex flex-col justify-between items-end">
              <div className="font-bold">{job.salary}</div>
              <Link href={`/jobs/${job.id}`} className="bg-black text-white cursor-pointer hover:scale-105 transition-all duration-500 px-5 py-2 rounded-md">View Details --&gt;</Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default page