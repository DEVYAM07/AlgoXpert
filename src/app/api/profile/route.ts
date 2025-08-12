import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: Request) {
  try {
    const { handle } = await req.json();

    if (!handle) {
      return NextResponse.json({ error: "Handle is required" }, { status: 400 });
    }

    const url = `https://codeforces.com/api/user.info?handles=${handle}`;
    const { data } = await axios.get(url);

    if (data.status !== "OK") {
      return NextResponse.json({ error: "Invalid handle" }, { status: 404 });
    }

    const user = data.result[0];

    return NextResponse.json({
      handle: user.handle,
      rank: user.rank,
      maxRank: user.maxRank,
      rating: user.rating,
      maxRating: user.maxRating,
      contribution: user.contribution,
      country: user.country,
      avatar: user.avatar,
      organization: user.organization,
       contest      :user.contests,
       submission   :user.submissions,


    });
  } catch (error) {
    console.error("Error fetching Codeforces data:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}







