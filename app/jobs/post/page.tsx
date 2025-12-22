'use client'
import React, { FormEvent } from 'react'

const page = () => {

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const data = {
      title: formData.get("title"),
      company: formData.get("company"),
      location: formData.get("location"),
      type: formData.get("type"),
      description: formData.get("description"),
      salary: formData.get("salary"),
    };

    try {
      await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",

        },
        body: JSON.stringify(data)
      })
      window.location.href = "/jobs";
    } catch (error){
      console.log(error)
    }


  }
  return (
    <div className='flex flex-col items-center m-5'>

      {/* ---------- form --------- */}
      <form action="" onSubmit={handleSubmit}>
        <div className="text-2xl font-bold mb-5">Post a Job</div>

        <div className="flex flex-col mb-2">
          <label htmlFor="" className='text-gray-500 mb-1 text-sm'>Job Title</label>
          <input type="text" name='title' className='border rounded-md border-gray-500 px-3 py-2 min-w-140 mb-2' />
        </div>

        <div className="flex flex-col mb-2">
          <label htmlFor="" className='text-gray-500 mb-1 text-sm'>Company</label>
          <input type="text" name='company' className='border rounded-md border-gray-500 px-3 py-2 min-w-140 ' />
        </div>

        <div className="flex flex-col mb-2">
          <label htmlFor="" className='text-gray-500 mb-1 text-sm'>Location</label>
          <input type="text" name='location' className='border rounded-md border-gray-500 px-3 py-2 min-w-140 ' />
        </div>

        <div className="flex flex-col  mb-2 relative">
          <label htmlFor="type" className='text-gray-500 mb-1 text-sm'>Job Type</label>

          <select name="type" id="" className='appearance-none bg-white border border-gray-500 rounded-md px-3 py-2'>
            <option value="Full-Time" className="">Full-Time</option>
            <option value="Part-Time" className="">Part-Time</option>
            <option value="Internship" className="">Internship</option>
            <option value="Co-op" className="">Co-op</option>
            <option value="Contract" className="">Contract</option>
          </select>
        <div className="rotate-180 absolute top-8 right-4 text-gray-500 ">^</div>
        </div>

        <div className="flex flex-col mb-2">
          <label htmlFor="" className='text-gray-500 mb-1 text-sm '>Description</label>
          <textarea name="description" id="" rows={7} className='border border-gray-500 rounded-md px-4 py-2 resize-none'></textarea>
        </div>

        <div className="flex flex-col mb-2">
          <label htmlFor="" className='text-gray-500 mb-1 text-sm'>Salary Range(optional)</label>
          <input type="text" name='salary' placeholder='eg: $80,0000 - $120,000' className='border rounded-md border-gray-500 px-3 py-2 min-w-140 ' />
        </div>

        <button type='submit' className='bg-black cursor-pointer text-white rounded-md p-2 min-w-140 lg:text-base text-sm  text-center mt-5 hover:scale-102 transition-all duration-500'>Post Job</button>

      </form>
    </div>
  )
}

export default page