'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const ApplyButton = ({jobId}: {jobId: string}) => {

    const {data: session, status} = useSession()
    const router = useRouter()
    const [errorMessage, setErrorMessage] = useState<string>("")
    const [applicationStatus, setApplicationStatus] = useState<"idle" | "success" | "error">("idle")

    const handleApply = async() => {
        if (!session){
            router.push("/auth/signin");
            return;
        }

        setErrorMessage("")
        setApplicationStatus("idle")

        try {

            const response = await fetch(`/api/jobs/${jobId}/apply`, {
                method: 'POST',
            });
            setApplicationStatus('success')
            
        } catch (error) {
            if (error instanceof Error) {
                console.log(error)
                setErrorMessage(error.message)
            } else {
                setErrorMessage("Failed to apply for job")
            }
            setApplicationStatus("error")
        }
    }
    if (status === "loading"){
        return <button onClick={handleApply} className='bg-black px-5 py-2 rounded-md text-white place-self-end font-semibold hover:scale-105 trasition-all duration-500' disabled>Loading...</button>
    }

    if (applicationStatus === 'success'){
        return (
            <div className="flex flex-col justify-end">
                <p className='bg-green-500 px-5 py-2 rounded-md text-white cursor-pointer font-semibold '>Application submitted successfully</p> 
                <Link href={'/dashboard'} className='mt-2 flex justify-end'>View your Applications &rarr;</Link>
            </div>
        )
        
    }

  return (
    <>
    <button onClick={handleApply} className='bg-black px-5 py-2 rounded-md text-white cursor-pointer place-self-end font-semibold hover:scale-105 trasition-all duration-500'>Apply to Opportunity</button>
    {applicationStatus === 'error' && <p>{errorMessage}</p>}

    </>
  )
}

export default ApplyButton