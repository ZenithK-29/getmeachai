import React from 'react'
import PaymentPage from '../../components/PaymentPage'
import connectDb from '@/db/connectDb'
import User from '@/models/User' 
import { notFound } from 'next/navigation'

const page = async ({ params }) => {

  const { username } = await params

  

  await connectDb()
  const checkuser = async () => {
    let u = await User.findOne({ username})
    if (!u) {
      notFound()
    }
  }
  
  await checkuser()

  return (
    <>
      <PaymentPage username={username} />
    </>
  )
}

export default page

export async function generateMetadata({ params}) {
  // read route params
  const { username } = await params
  
 
 
  return {
    title: `${username} - Get me a chai`,
    description: `Support ${username} by buying them a chai! Show your appreciation with a small gesture.`,
  }
}