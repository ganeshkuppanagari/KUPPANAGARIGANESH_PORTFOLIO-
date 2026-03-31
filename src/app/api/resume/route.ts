import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const RESUME_PATH = path.join(process.cwd(), "src", "data", "resume.json");

export async function GET() {
  try {
    const fileContent = fs.readFileSync(RESUME_PATH, "utf-8");
    const data = JSON.parse(fileContent);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to read resume data" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    fs.writeFileSync(RESUME_PATH, JSON.stringify(body, null, 2), "utf-8");
    return NextResponse.json({ success: true, message: "Resume updated successfully!" });
  } catch {
    return NextResponse.json({ error: "Failed to save resume data" }, { status: 500 });
  }
}
