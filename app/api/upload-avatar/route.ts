import { NextRequest, NextResponse } from 'next/server';
import { writeFile, unlink } from 'fs/promises';
import { join } from 'path';
import * as ftp from 'basic-ftp';
import { tmpdir } from 'os';
import { apiClient } from '@/lib/logToMangment';

export async function POST(request: NextRequest) {
  let tempFilePath: string | null = null;

  try {
    const formData = await request.formData();
    const file = formData.get('avatar') as File;
    const userId = formData.get('userId') as string;
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'File must be an image' },
        { status: 400 }
      );
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size must be less than 5MB' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const timestamp = Date.now();
    const fileExtension = file.name.split('.').pop();
    const fileName = `avatar-${timestamp}.${fileExtension}`;

    // Save to temporary file
    tempFilePath = join(tmpdir(), fileName);
    await writeFile(tempFilePath, buffer);

    // Upload to FTP (must complete before returning URL)
    const client = new ftp.Client();
    client.ftp.verbose = false;

    await client.access({
      host: process.env.CPANEL_FTP_HOST || 'your-cpanel-host.com',
      user: process.env.CPANEL_FTP_USER || 'your-cpanel-username',
      password: process.env.CPANEL_FTP_PASSWORD || 'your-cpanel-password',
      secure: false,
    });

    // Navigate to avatars directory (create if needed)
    try {
      await client.cd('avatars');
    } catch {
      await client.send('MKD avatars');
      await client.cd('avatars');
    }

    // Upload file and wait for completion
    await client.uploadFrom(tempFilePath, fileName);
    client.close();
    console.log('Avatar uploaded to FTP:', fileName);

    // Return the public URL
    const fileUrl = `https://6ps.si/avatars/${fileName}`;

    // Update Logto in background (non-blocking)
    (async () => {
      try {
        await apiClient.PATCH('/api/users/{userId}', {
          params: { path: { userId } },
          body: { avatar: fileUrl },
        });
        console.log('Avatar updated in Logto for user:', userId);
      } catch (error) {
        console.error('Error updating avatar in Logto:', error);
      }
    })();

    return NextResponse.json(
      { 
        message: 'Avatar uploaded successfully',
        url: fileUrl 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error uploading avatar:', error);
    return NextResponse.json(
      { error: 'Error uploading avatar' },
      { status: 500 }
    );
  } finally {
    // Clean up temporary file
    if (tempFilePath) {
      try {
        await unlink(tempFilePath);
      } catch (cleanupError) {
        console.error('Error cleaning up temporary file:', cleanupError);
      }
    }
  }
}
