"use client"
import React, { use, useEffect, useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from 'next/navigation'
import { updateProfile, fetchuser } from '@/actions/useactions'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const Dashboard = () => {

    const { data: session, update } = useSession()
    const router = useRouter()
    const [form, setform] = useState({})

    

    useEffect(() => {


        if (!session) {
            router.push("/login")
            return
        }

        getData()

    }, [router, session])



    const getData = async () => {
        let u = await fetchuser(session.user.name)
        setform(u)
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    

    const handleSubmit = async (e) => {
        
        let a = await updateProfile(e, session.user.name)
        toast('Profile Updated Successfully!', {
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
            <div className="container mx-auto py-5">
                <h1 className="text-3xl font-bold mb-6 text-center">
                    Welcome to your Dashboard
                </h1>

                <form className="space-y-6 max-w-2xl mx-auto" action={handleSubmit}>
                    <div>
                        <label htmlFor="name" className="block mb-2.5 text-sm font-medium text-heading">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="bg-gray-100 border border-default-medium text-black rounded-lg text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                            placeholder="John Doe"
                            name='name'
                            value={form.name ? form.name : ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-heading">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="bg-gray-100 border border-default-medium text-black rounded-lg text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                            placeholder="john.doe@example.com"
                            name='email'
                            value={form.email ? form.email : ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="username" className="block mb-2.5 text-sm font-medium text-heading">
                            Username
                        </label>
                        <input
                            type="text"
                            id="username"
                            className="bg-gray-100 border border-default-medium text-black rounded-lg text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                            placeholder="Your Username"
                            name='username'
                            value={form.username ? form.username : ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="profilepic" className="block mb-2.5 text-sm font-medium text-heading">
                            Profile picture
                        </label>
                        <input
                            type="text"
                            id="profilepic"
                            className="bg-gray-100 border border-default-medium text-black rounded-lg text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                            placeholder="Profile pic"
                            name='profilepic'
                            value={form.profilepic ? form.profilepic : ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="coverpic" className="block mb-2.5 text-sm font-medium text-heading">
                            Cover picture
                        </label>
                        <input
                            type="text"
                            id="coverpic"
                            className="bg-gray-100 border border-default-medium text-black rounded-lg text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                            placeholder="Cover pic"
                            name='coverpic'
                            value={form.coverpic ? form.coverpic : ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="razorpayid" className="block mb-2.5 text-sm font-medium text-heading">
                            Razorpay Id
                        </label>
                        <input
                            type="text"
                            id="razorpayid"
                            className="bg-gray-100 border border-default-medium text-black rounded-lg text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                            placeholder=""
                            name='razorpayid'
                            value={form.razorpayid ? form.razorpayid : ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="razorpaysecret" className="block mb-2.5 text-sm font-medium text-heading">
                            Razorpay Secret
                        </label>
                        <input
                            type="text"
                            id="razorpaysecret"
                            className="bg-gray-100 border border-default-medium text-black rounded-lg text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
                            placeholder=""
                            name='razorpaysecret'
                            value={form.razorpaysecret ? form.razorpaysecret : ""}
                            onChange={handleChange}
                        />
                    </div>


                    <button
                        type="submit"
                        className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 w-full rounded-lg"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </>

    )
}

export default Dashboard
