"use client"
import React, { useEffect } from 'react'
import Script from 'next/script'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { fetchuser, initiate } from '@/actions/useactions'
import { fetchPayment } from '@/actions/useactions'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation'
import { notFound } from "next/navigation"


const PaymentPage = ({ username }) => {

    const { data: session } = useSession()
    const [paymentform, setpaymentform] = useState({name: '', message: '', amount: ''})
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setpayments] = useState([])
    const searchParams = useSearchParams()
    const router = useRouter()

    

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {

        if (searchParams.get("paymentDone")) {
            toast('Payment has been made successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });

            router.push(`/${username}`)
        }

    }, [searchParams])



    const handleChange = (e) => {
        setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
        
    }

    const getData = async () => {
        const u = await fetchuser(username)


        setcurrentUser(u)
        let dbPayments = await fetchPayment(username)
        setpayments(dbPayments)
      
    }

    


    const pay = async (amount) => {
        //Get an order id from the server

        let a = await initiate(amount, username, paymentform)
        let orderId = a.id

        var options = {
            "key": process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard
            "amount": amount, // Amount is in currency subunits. 
            "currency": "INR",
            "name": "Acme Corp", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            "callback_url": `${process.env.NEXT_PUBLIC_BASE_URL}/api/razorpay`,
            "method": {
                upi: true,
                card: true,
                netbanking: true,
                wallet: true,
                paylater: true,
            },
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        };

        var rzp1 = new Razorpay(options);
        rzp1.open();
    }




    return (
        <>

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>


            <div className='cover relative'>
                <img className='object-cover w-full h-[450] relative' src={currentUser?.coverpic} alt="" />
                <div className='profilepic absolute right-[47.35%] -bottom-10 '>
                    <img className='rounded-full border border-slate-50' width={100} height={100} src={currentUser?.profilepic} alt="" />
                </div>
            </div>

            <div className="username flex flex-col justify-center items-center gap-2 my-16">
                <div className='font-bold text-2xl'>
                    {username}
                </div>
                <div className='text-slate-400'>
                    Lets help {username} by getting them some chais ☕
                </div>
                <div className='text-slate-400'>
                    {payments.length} Payments . raised ₹{payments.reduce((a, b) => a + b.amount, 0) / 100}
                </div>

                <div className="payment flex gap-3 w-[80%] mt-11">
                    {/* Show a list of all supporters as a leaderboard   */}

                    <div className='supporters w-1/2 bg-slate-900 rounded-lg p-10'>
                        <h2 className='font-bold text-2xl my-5'>Supporters</h2>
                        <ul className='mx-5 text-lg'>
                            {payments.length === 0 && <div>No supporters yet. Be the first one to support!</div>}
                            {payments.map((p, i) => {
                                return <li key={p._id} className='my-6 flex gap-3 items-center'>
                                    <img width={28} className='rounded-full' src="/avatar.gif" alt="" />
                                    <span>
                                        {p.name} donated <span className='font-bold'>₹{(p.amount) / 100}</span> with a message {p.message}
                                    </span>
                                </li>
                            })}
                        </ul>
                    </div>

                    <div className="makePayment w-1/2 bg-slate-900 rounded-lg p-10">
                        <h2 className='text-2xl font-bold my-5'>Make a payment</h2>
                        <div className='flex flex-col gap-2 '>
                            {/* input for name and mesage */}
                            <input onChange={handleChange} value={paymentform.name} name="name" className='w-full bg-slate-800 p-3' type="text" placeholder='Enter Name' />
                            <input onChange={handleChange} value={paymentform.message} name='message' className='w-full bg-slate-800 p-3' type="text" placeholder='Enter Message' />
                            <input onChange={handleChange} value={paymentform.amount} name='amount' className='w-full bg-slate-800 p-3' type="text" placeholder='Enter Amount' />
                            <button onClick={() => pay(paymentform.amount * 100)} className='text-white bg-gradient-to-r rounded-lg cursor-pointer from-cyan-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5r disabled:from-blue-600 disabled:cursor-default' disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4|| paymentform.amount <=0 }>Pay</button>
                        </div>

                        {/* Or choose from these amounts */}

                        <div className='flex gap-2 mt-5'>
                            <button className='bg-slate-800 p-3 rounded-lg cursor-pointer' onClick={() => pay(1000)}>Pay ₹10</button>
                            <button className='bg-slate-800 p-3 rounded-lg cursor-pointer' onClick={() => pay(2000)}>Pay ₹20</button>
                            <button className='bg-slate-800 p-3 rounded-lg cursor-pointer' onClick={() => pay(3000)}>Pay ₹30</button>
                        </div>


                    </div>
                </div>

            </div>
        </>
    )
}

export default PaymentPage
