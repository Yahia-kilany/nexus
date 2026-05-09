import { Liveblocks } from "@liveblocks/node";
import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const liveblocks = new Liveblocks({
  secret: process.env.LIVEBLOCKS_SECRET_KEY || "sk_placeholder",
});

export async function POST(request: Request) {
  const user = await currentUser();

  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  // Get the room from the request body
  const { room } = await request.json();

  // Start an auth session inside your endpoint
  const session = liveblocks.prepareSession(
    user.id,
    {
      userInfo: {
        name: user.firstName || "Anonymous",
        avatar: user.imageUrl,
        color: "#" + Math.floor(Math.random() * 16777215).toString(16),
      },
    }
  );

  // Implement your own logic for checking if the user should have access to the room
  // For now, we allow access to all rooms
  session.allow(room, session.FULL_ACCESS);

  // Authorize the user and return the result
  const { status, body } = await session.authorize();
  return new NextResponse(body, { status });
}
