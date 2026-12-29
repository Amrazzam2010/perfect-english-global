import {Injectable} from '@nestjs/common';import {S3Client,PutObjectCommand,GetObjectCommand} from '@aws-sdk/client-s3';import {getSignedUrl} from '@aws-sdk/s3-request-presigner';
/** S3-compatible adapter: AWS S3 / Cloudflare R2 / MinIO via env only. */
@Injectable()export class StorageService{
  private client=new S3Client({region:process.env.S3_REGION??'auto',endpoint:process.env.S3_ENDPOINT||undefined,
    credentials:process.env.S3_ACCESS_KEY_ID?{accessKeyId:process.env.S3_ACCESS_KEY_ID,secretAccessKey:process.env.S3_SECRET_ACCESS_KEY??''}:undefined});
  private bucket=process.env.S3_BUCKET??'perfect-english';
  async presignUpload(key:string,contentType:string){return getSignedUrl(this.client,new PutObjectCommand({Bucket:this.bucket,Key:key,ContentType:contentType}),{expiresIn:900});}
  async presignDownload(key:string){return getSignedUrl(this.client,new GetObjectCommand({Bucket:this.bucket,Key:key}),{expiresIn:900});}
}
