import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import connectDb from "@/db/connectDb";
import Razorpay from "razorpay";
import User from "@/models/User";

export const POST = async (req) => {
  await connectDb();
  let body = await req.formData()
  body = Object.fromEntries(body)

  //Check if razorpay id is present or not on the server

  let p = await Payment.findOne({ oid: body.razorpay_order_id });

  if(!p){
    return NextResponse.json({success: false, message: "No Payment Order ID Found"});
  }

  //fetch the secret of the user who is receiving the payment 
  let user = await User.findOne({username: p.to_user})
  const secret = user.razorpaysecret

  let xx = validatePaymentVerification({
    "order_id": body.razorpay_order_id,
    "payment_id": body.razorpay_payment_id,
  }, body.razorpay_signature ,secret);

  if (xx){
    const updatedPayment = await Payment.findOneAndUpdate({oid: body.razorpay_order_id}, {done: true}, {new: true});
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL}/${updatedPayment.to_user}?paymentDone=true`);
  }

  else{
    return NextResponse.json({success: false, message: "Payment verification failed"});
  }
}
 
