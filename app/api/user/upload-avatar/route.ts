import { writeFile, unlink } from "fs/promises";
import { join } from "path";
import os from "os";
import { Client } from "basic-ftp";

export const config = { api: { bodyParser: false } };

export async function POST(request: { formData: () => any }) {
  try {
    const formData = await request.formData();
    const file = formData.get("avatar");

    if (!file) {
      return Response.json(
        { success: false, error: "Missing 'avatar' file" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const tempPath = join(os.tmpdir(), file.name);
    await writeFile(tempPath, buffer);

    const client = new Client();
    await client.access({
      host: process.env.CPANEL_FTP_HOST!,
      user: process.env.CPANEL_FTP_USER!,
      password: process.env.CPANEL_FTP_PASSWORD!,
      secure: false,
    });

    // ✅ List contents of public_html
    await client.cd("public_html");
    const list = await client.list();
    console.log("Contents of public_html:");
    list.forEach(item => {
      console.log(`${item.name} | Type: ${item.isDirectory ? "Dir" : "File"}`);
    });

    // Upload the file to public_html/profilePicture
    const remoteFilename = `avatar_${Date.now()}_${file.name}`;
    const remotePath = `public_html/profilePicture/${remoteFilename}`;
    await client.uploadFrom(tempPath, remotePath);

    client.close();
    await unlink(tempPath);

    const avatarUrl = `https://${process.env.NEXT_PUBLIC_DOMAIN}/profilePicture/${remoteFilename}`;

    return Response.json({
      success: true,
      avatarUrl,
      remotePath,
    });
  } catch (error: any) {
    console.error("Upload error:", error);
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
