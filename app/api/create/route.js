import { StreamChat } from "stream-chat";
import { clerkClient } from "@clerk/nextjs/server";
const api_key = "2s2xkcg5p5nx"
const secret_key = "hdpu434ryg9rnh4p88ftxh69vs9r2rm49bcjb4pbbajmqhxx9sq9cfe3fqhswzvh"
export async function POST(request) {
    const serverClient = StreamChat.getInstance(api_key, secret_key);
    const user = await request.json()
    const token = serverClient.createToken(user.data.id);
    console.log("A new user has been created", token)
    const client = await clerkClient()
    await serverClient.upsertUser({ id: user.data.id })
    await client.users.updateUserMetadata(user.data.id, {
        publicMetadata:
        {
            token: token
        },
    })
    const slugs = ["discuss-python-new", "discuss-js-new", "discuss-React-new", "discuss-node-new", "discuss-ml-new", "discuss-data_science-new"];
    slugs.forEach(async (items) => {
        const channel = serverClient.channel('messaging', items,
            {
                name: items + ' Discussions',
                created_by_id: user.data.id
            });
        await channel.create()
        channel.addMembers([user.data.id])
    })
    return Response.json({ token });
}