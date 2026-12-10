import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  const client = await clientPromise;
  const db = client.db("ewb_db");
  const submissions = await db
    .collection("submissions")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();

  const lines: string[] = [];
  for (const s of submissions) {
    lines.push(`Name: ${s.name}`);
    lines.push(`Email: ${s.email}`);
    lines.push(`Year: ${s.year}`);
    lines.push(`Department: ${s.depart}`);
    lines.push(`Roll No: ${s.rollNo}`);
    lines.push(`Phone: ${s.phone}`);
    lines.push(`Campus: ${s.campus}`);
    lines.push(`LinkedIn: ${s.linkedIn || "—"}`);
    lines.push(`Team 1: ${s.team1}`);
    lines.push(`Team 2: ${s.team2 || "—"}`);
    lines.push("");
    (s.selectedQuestions || []).forEach((q: string, i: number) => {
      lines.push(`Q${i + 1}: ${q}`);
      lines.push(`A${i + 1}: ${s.answers?.[i] || "—"}`);
    });
    lines.push("");
    lines.push("..................................................");
    lines.push("");
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="submissions.txt"',
    },
  });
}