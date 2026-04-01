import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

type SubscribeBody = {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  country?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SubscribeBody;
    const email = body.email?.trim().toLowerCase();

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ message: "Valid email is required." }, { status: 400 });
    }

    const lead = await prisma.studentFinancingLead.upsert({
      where: { email },
      update: {
        firstName: body.firstName?.trim() || undefined,
        lastName: body.lastName?.trim() || undefined,
        phone: body.phone?.trim() || undefined,
        country: body.country?.trim() || undefined,
      },
      create: {
        email,
        firstName: body.firstName?.trim(),
        lastName: body.lastName?.trim(),
        phone: body.phone?.trim(),
        country: body.country?.trim(),
      },
    });

    return NextResponse.json({
      message: "Thanks. You have been added to the financing waitlist.",
      id: lead.id,
    });
  } catch (error) {
    console.error("Subscribe lead failed", error);
    return NextResponse.json({ message: "Failed to save lead." }, { status: 500 });
  }
}
