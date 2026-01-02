/**
 * Appointment Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/appointment.go
 */

import type { User } from './User.types'
import type { Service } from './Service.types'

export type AppointmentStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'

export interface Appointment {
  id: number
  uuid: string
  client_id: number
  staff_id: number
  start_time: string
  end_time: string
  status: AppointmentStatus
  notes: string | null
  created_at: string
  updated_at: string
  // Relations
  client?: User
  staff?: User
  appointment_services?: AppointmentService[]
}

export interface AppointmentService {
  id: number
  appointment_id: number
  service_id: number
  price: number
  created_at: string
  // Relations
  appointment?: Appointment
  service?: Service
}
