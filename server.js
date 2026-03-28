import {fastify } from "fastify"
import { DatabaseMemory } from "./databse-memory.js"
import { DatabasePostgres } from "./databse-postgres.js"

const server = fastify()

//const database = new DatabaseMemory()

const database = new DatabasePostgres

server.post("/create-video", async (request, reply) => {
    const { title, description, duration } = request.body

    await database.create({
        title,
        description,
        duration,
    })

    return reply.status(201).send()
})

server.get("/list-video", async (request) => {
    const search = request.query.search

    const videos = await database.list(search)

    return videos
})

server.put("/update-video/:id", async (request, reply) => {
    const videoId = request.params.id

    const { title, description, duration } = request.body

    await database.update(videoId, {
        title,
        description,
        duration
    })

    return reply.status(204).send()
})

server.delete("/delete-video/:id", async (request, reply) => {
    const videoId = request.params.id

    await database.delete(videoId)

    return reply.status(204).send()
})

server.listen({
    port: process.env.PORT ?? 3333,
})