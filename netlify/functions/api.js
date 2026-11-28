import { connectLambda } from '@netlify/blobs'
import serverless from 'serverless-http'
import app from '../../server/app.js'
import { enableNetlifyBlobs } from '../../server/lib/storage.js'

enableNetlifyBlobs()

const run = serverless(app)

export const handler = async (event, context) => {
  connectLambda(event)
  return run(event, context)
}
