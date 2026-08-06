CREATE INDEX `donations_status_idx` ON `donations` (`status`);--> statement-breakpoint
CREATE INDEX `donations_category_idx` ON `donations` (`category`);--> statement-breakpoint
CREATE INDEX `donations_distance_idx` ON `donations` (`distance`);--> statement-breakpoint
CREATE INDEX `donations_created_at_idx` ON `donations` (`created_at`);--> statement-breakpoint
CREATE INDEX `messages_thread_created_idx` ON `messages` (`thread`,`created_at`);