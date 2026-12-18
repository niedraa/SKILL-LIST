CREATE TABLE "guest_claim" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"token_hash" text NOT NULL,
	"kind" text NOT NULL,
	"ref_id" text NOT NULL,
	"auto_login" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"used_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "guest_claim" ADD CONSTRAINT "guest_claim_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "guest_claim_user_idx" ON "guest_claim" USING btree ("user_id");--> statement-breakpoint
ALTER TABLE "guest_claim" ENABLE ROW LEVEL SECURITY;
