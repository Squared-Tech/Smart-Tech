import app from './app.js'
import { config } from './config.js'
import { adminAccounts } from './lib/accounts.js'

const port = Number(process.env.PORT || 3001)

app.listen(port, () => {
  console.log(`SmartTech API and preview running on http://localhost:${port}`)
  console.log(`Storage: ${process.env.NETLIFY_BLOBS_CONTEXT ? 'Netlify Blobs' : 'local files'}`)
  console.log(`Email transport: ${config.mail.mode}`)
  if (config.mail.mode === 'file') {
    console.log(`Emails are written to ${config.dataDir}/outbox for local review.`)
  }
  if (adminAccounts.length) {
    console.log(`Admin accounts: ${adminAccounts.map((account) => account.email).join(', ')}`)
  }
})