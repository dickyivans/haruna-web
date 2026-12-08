"use server"

import {
  getAvailability,
  createReservation,
  type Availability,
  type CreateInput,
} from "@/lib/reservation"
import { syncReservationToChatbot } from "@/lib/chatbot-sync"

export async function loadAvailability(
  kode: string,
  dateStr: string,
): Promise<Availability | null> {
  return getAvailability(kode, dateStr)
}

export type SubmitState = { ok: boolean; code?: string; error?: string }

export async function submitReservation(input: CreateInput): Promise<SubmitState> {
  const res = await createReservation(input)
  if (res.ok) await syncReservationToChatbot(res.code)
  return res.ok ? { ok: true, code: res.code } : { ok: false, error: res.error }
}
