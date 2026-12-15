CREATE TABLE "leads" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text NOT NULL,
	"project_type" text NOT NULL,
	"location" text DEFAULT '' NOT NULL,
	"requirement" text DEFAULT '' NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"email_sent" boolean DEFAULT false NOT NULL,
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
