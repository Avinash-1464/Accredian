import { NextRequest, NextResponse } from "next/server";

// Simple in-memory storage (in production, use a database)
type Lead = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  createdAt: string;
};
const leads: Lead[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Create lead object
    const lead = {
      id: Date.now(),
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      company: body.company || "",
      jobTitle: body.jobTitle || "",
      createdAt: new Date().toISOString(),
    };

    // Store lead
    leads.push(lead);

    // Log to console (for demonstration)
    console.log("New lead received:", lead);

    return NextResponse.json(
      { message: "Lead captured successfully", lead },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing lead:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

// GET endpoint to retrieve all leads (for admin purposes)
export async function GET() {
  return NextResponse.json({ leads, count: leads.length }, { status: 200 });
}
