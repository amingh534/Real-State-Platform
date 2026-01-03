import { NextResponse } from "next/server";
import connectDB from "@/utils/connectDB";
import Profile from "@/models/Profile";
import { getServerSession } from "next-auth";
import User from "@/models/User";
import { Types } from "mongoose";

export async function POST(req) {
  try {
    
    await connectDB();
    
    const body = await req.json();
    
    const {
      title,
      description,
      location,
      phone,
      price,
      realState,
      category,
      amenities,
      rules,
      constructionDate,
    } = body;
    
    const session = await getServerSession(req);
    
    if (!session) {
      return NextResponse.json(
        {
          error: "لطفا وارد حساب کاربری خود شوید",
        },
        { status: 401 }
      );
    }

    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json(
        { error: "حساب کاربری یافت شد" },
        { status: 404 }
      );
    }
    if (
      !title ||
      !description ||
      !location ||
      !phone ||
      !price ||
      !realState ||
      !category ||
      !constructionDate
    ) {
      return NextResponse.json(
        { error: "لطفا اطلاعات معتبر وارد کنید " },
        { status: 400 }
      );
    }
    const existProfile = await Profile.findOne({ userId: user._id });
    if (existProfile) {
      return NextResponse.json(
        { error: "اطلاعات قبلا وارد شده است" },
        { status: 422 }
      );
    }
    const createProfile = await Profile.create({
      title,
      description,
      location,
      phone,
      price: +price,
      realState,
      category,
      amenities,
      rules,
      constructionDate,
      userId: new Types.ObjectId(user._id),
    });
    console.log(createProfile);

    return NextResponse.json(
      { message: "آگهی جدید اضافه شد" },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "مشکلی در سرور رخ داده است" },
      { status: 500 }
    );
  }
}
