import { storagePut } from "./storage";
import sharp from "sharp";

interface UploadImageOptions {
  fileBuffer: Buffer;
  fileName: string;
  userId: number;
  imageType: 'logo' | 'hero' | 'gallery';
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

/**
 * Upload and optimize image to S3
 * Automatically compresses and resizes images
 */
export async function uploadAndOptimizeImage(options: UploadImageOptions): Promise<{ url: string; fileKey: string; fileSize: number }> {
  const {
    fileBuffer,
    fileName,
    userId,
    imageType,
    maxWidth = 1920,
    maxHeight = 1080,
    quality = 85,
  } = options;

  // Optimize image with sharp
  let optimizedBuffer: Buffer;
  let mimeType: string;

  try {
    const image = sharp(fileBuffer);
    const metadata = await image.metadata();

    // Determine output format
    const format = metadata.format === 'png' ? 'png' : 'jpeg';
    mimeType = format === 'png' ? 'image/png' : 'image/jpeg';

    // Resize and compress
    optimizedBuffer = await image
      .resize(maxWidth, maxHeight, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      [format]({ quality })
      .toBuffer();

  } catch (error) {
    console.error('Image optimization failed:', error);
    // Fallback to original if optimization fails
    optimizedBuffer = fileBuffer;
    mimeType = 'image/jpeg';
  }

  // Generate unique file key
  const timestamp = Date.now();
  const randomSuffix = Math.random().toString(36).substring(7);
  const extension = mimeType === 'image/png' ? 'png' : 'jpg';
  const sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
  const fileKey = `user-${userId}/${imageType}/${sanitizedFileName}-${timestamp}-${randomSuffix}.${extension}`;

  // Upload to S3
  const { url } = await storagePut(fileKey, optimizedBuffer, mimeType);

  return {
    url,
    fileKey,
    fileSize: optimizedBuffer.length,
  };
}

/**
 * Delete image from S3
 */
export async function deleteImage(fileKey: string): Promise<void> {
  // TODO: Implement S3 delete if storage module supports it
  // For now, we just remove the reference from the database
  console.log(`Image deletion requested for: ${fileKey}`);
}

