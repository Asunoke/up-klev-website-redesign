import { randomBytes, scrypt as nodeScrypt } from "node:crypto"
import { promisify } from "node:util"

const scrypt = promisify(nodeScrypt)
let input = ""

for await (const chunk of process.stdin) input += chunk
const password = input.replace(/[\r\n]+$/, "")

if (password.length < 14) {
  console.error("Use an administrator password with at least 14 characters.")
  process.exit(1)
}

const salt = randomBytes(16)
const hash = await scrypt(password, salt, 64)
console.log(`scrypt$${salt.toString("base64url")}$${Buffer.from(hash).toString("base64url")}`)
