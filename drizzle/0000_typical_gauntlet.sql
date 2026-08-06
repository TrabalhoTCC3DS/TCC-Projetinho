CREATE TABLE `donations` (
	`id` text PRIMARY KEY NOT NULL,
	`emoji` text DEFAULT '🍲' NOT NULL,
	`title` text NOT NULL,
	`category` text NOT NULL,
	`donor` text NOT NULL,
	`distance` real DEFAULT 0 NOT NULL,
	`quantity` text NOT NULL,
	`expires` text NOT NULL,
	`pickup` text NOT NULL,
	`conservation` text NOT NULL,
	`verified` integer DEFAULT false NOT NULL,
	`urgency` text DEFAULT 'Média' NOT NULL,
	`status` text DEFAULT 'Disponível' NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`thread` text NOT NULL,
	`sender` text NOT NULL,
	`body` text NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `profiles` (
	`email` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`phone` text DEFAULT '' NOT NULL,
	`document` text DEFAULT '' NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `reviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`donation_id` text NOT NULL,
	`partner` text NOT NULL,
	`rating` integer NOT NULL,
	`comment` text DEFAULT '' NOT NULL,
	`created_at` text NOT NULL
);
