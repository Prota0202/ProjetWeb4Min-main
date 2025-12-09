import {query,action} from "@solidjs/router"
import { db } from './db'
import {z} from 'zod'

export const getCup = query(async () => {
  'use server'
  return db.cup.findMany()
}, 'getCup')

const schema = z.object({
    title: z.string(),
    completed: z.boolean(),
})