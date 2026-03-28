import postgres from 'postgres'
import 'dotenv/config'

const { POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB } = process.env

const connectionString = `postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:5433/${POSTGRES_DB}`

export const sql = postgres(connectionString)