import { Client } from 'appwrite';

const client = new Client()
  .setEndpoint(process.env.APPWRITEAPIENDPOINT || 'https://sgp.cloud.appwrite.io/v1')
  .setProject(process.env.APPWRITEAPIPROJECTID || '6b1ba18c00179b50004c');

await client.ping()