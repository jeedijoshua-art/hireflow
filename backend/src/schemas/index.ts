import { pgTable, serial, varchar, text, timestamp, integer, jsonb } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password_hash: varchar('password_hash', { length: 255 }).notNull(),
  role: varchar('role', { length: 50 }).default('recruiter'),
  created_at: timestamp('created_at').defaultNow()
});

export const candidates = pgTable('candidates', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 50 }),
  created_at: timestamp('created_at').defaultNow()
});

export const interviews = pgTable('interviews', {
  id: serial('id').primaryKey(),
  candidate_id: integer('candidate_id').references(() => candidates.id).notNull(),
  interview_type: varchar('interview_type', { length: 100 }).notNull(),
  status: varchar('status', { length: 50 }).default('pending'),
  created_at: timestamp('created_at').defaultNow()
});

export const behavior_reports = pgTable('behavior_reports', {
  id: serial('id').primaryKey(),
  candidate_id: integer('candidate_id').references(() => candidates.id).notNull(),
  confidence_score: integer('confidence_score'),
  communication_score: integer('communication_score'),
  eye_contact_score: integer('eye_contact_score'),
  body_language_score: integer('body_language_score'),
  report_data: jsonb('report_data'),
  created_at: timestamp('created_at').defaultNow()
});

export const resume_reports = pgTable('resume_reports', {
  id: serial('id').primaryKey(),
  candidate_id: integer('candidate_id').references(() => candidates.id).notNull(),
  resume_score: integer('resume_score'),
  technical_score: integer('technical_score'),
  pdf_url: text('pdf_url'),
  report_data: jsonb('report_data'),
  created_at: timestamp('created_at').defaultNow()
});

export const analytics = pgTable('analytics', {
  id: serial('id').primaryKey(),
  candidate_id: integer('candidate_id').references(() => candidates.id).notNull(),
  overall_score: integer('overall_score'),
  recommendation: varchar('recommendation', { length: 255 }),
  created_at: timestamp('created_at').defaultNow()
});
