import AWS from 'aws-sdk'

// Configure AWS SDK
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION || 'us-east-1',
})

export const s3 = new AWS.S3()

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME

if (!BUCKET_NAME) {
  throw new Error('AWS_S3_BUCKET_NAME is not set in environment variables')
}

export interface UploadFileParams {
  file: Buffer
  fileName: string
  contentType: string
  folder?: string
}

export async function uploadFile({
  file,
  fileName,
  contentType,
  folder = 'uploads',
}: UploadFileParams) {
  try {
    const key = folder ? `${folder}/${fileName}` : fileName
    
    const uploadParams = {
      Bucket: BUCKET_NAME!,
      Key: key,
      Body: file,
      ContentType: contentType,
      ACL: 'public-read' as const,
    }

    const result = await s3.upload(uploadParams).promise()

    return {
      success: true,
      url: result.Location,
      key: result.Key,
      bucket: result.Bucket,
    }
  } catch (error) {
    console.error('S3 upload failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Upload failed',
    }
  }
}

export async function deleteFile(key: string) {
  try {
    await s3.deleteObject({
      Bucket: BUCKET_NAME!,
      Key: key,
    }).promise()

    return {
      success: true,
    }
  } catch (error) {
    console.error('S3 delete failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Delete failed',
    }
  }
}

export async function getSignedUrl(key: string, expiresIn: number = 3600) {
  try {
    const url = await s3.getSignedUrlPromise('getObject', {
      Bucket: BUCKET_NAME!,
      Key: key,
      Expires: expiresIn,
    })

    return {
      success: true,
      url,
    }
  } catch (error) {
    console.error('S3 signed URL generation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Signed URL generation failed',
    }
  }
}

export async function generatePresignedPost(
  fileName: string,
  contentType: string,
  folder: string = 'uploads'
) {
  try {
    const key = `${folder}/${fileName}`
    
    const presignedPost = await s3.createPresignedPost({
      Bucket: BUCKET_NAME!,
      Fields: {
        key,
        'Content-Type': contentType,
      },
      Expires: 60, // 1 minute
      Conditions: [
        ['content-length-range', 0, 10485760], // 10MB max
        ['starts-with', '$Content-Type', contentType.split('/')[0]],
      ],
    })

    return {
      success: true,
      presignedPost,
      key,
    }
  } catch (error) {
    console.error('S3 presigned POST generation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Presigned POST generation failed',
    }
  }
}