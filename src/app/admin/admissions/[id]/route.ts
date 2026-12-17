import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  // ...then use `id` wherever the code used `params.id`

  return NextResponse.json({
    status: "success",
    applicantId: id,
    data: {
      name: "Ibrahim Sani",
      phone: "08031234567",
      email: "ibrahim.sani@example.com",
      track: "Level 1: Spoken English",
      paymentStatus: "Verified",
      amountPaid: 15000,
      enrolledAt: new Date().toISOString()
    }
  });
}