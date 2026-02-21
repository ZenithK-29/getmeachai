"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/User"


export const initiate = async (amount, to_username, paymentform) => {
    await connectDb();

    
    //fetch the secret of the user who is receiving the payment 
    let user = await User.findOne({ username: to_username })
    const secret = user.razorpaysecret

    var instance = new Razorpay({
        key_id: user.razorpayid,
        key_secret: secret
    })


    let options = {
        amount: Number.parseInt(amount),
        currency: "INR",
    }

    let x = await instance.orders.create(options)

    //create a payment object which shows pendding payment

    await Payment.create({
        oid: x.id,
        amount: amount,
        to_user: to_username,
        name: paymentform.name,
        message: paymentform.message
        
    })

    return x
}

export const fetchuser = async (username) => {
    await connectDb();
    let u = await User.findOne({ username: username })
    

    if (!u) {
        
        return null
    }
    let user = u.toObject({ flattenObjectIds: true })
    return JSON.parse(JSON.stringify(user))
}

export const fetchPayment = async (username) => {
    await connectDb();
    //find all payment in decreasing order of amount and flatten the object ids
    let p = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(10).lean()
    // let payment = p.toObject({flattenObjectIds: true})
    return JSON.parse(JSON.stringify(p))
}

export const updateProfile = async (data, oldusername) => {
    await connectDb();
    
    let ndata = Object.fromEntries(data)
    
    let updatedUser = await User.findOne({ username: ndata.username })

    if (oldusername !== ndata.username) {
        let u = await User.findOne({ username: ndata.username })
        if (u) {
            return { error: "Username already exists" }
        }
        await User.updateOne({ email: ndata.email }, ndata)
        //Update all the username of the payments table
        await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })

    }

    else{
        await User.updateOne({ email: ndata.email }, ndata)
    }

}