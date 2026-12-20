CREATE TABLE `traffic_ip_hourly` (
	`bucket_start` integer NOT NULL,
	`host` text NOT NULL,
	`client_ip` text NOT NULL,
	`requests` integer NOT NULL,
	PRIMARY KEY(`bucket_start`, `host`, `client_ip`)
);
--> statement-breakpoint
CREATE TABLE `traffic_upstream_hourly` (
	`bucket_start` integer NOT NULL,
	`host` text NOT NULL,
	`upstream` text NOT NULL,
	`requests` integer NOT NULL,
	`errors` integer NOT NULL,
	`duration_ms_sum` real NOT NULL,
	PRIMARY KEY(`bucket_start`, `host`, `upstream`)
);
--> statement-breakpoint
INSERT INTO `traffic_ip_hourly` (`bucket_start`, `host`, `client_ip`, `requests`) SELECT (`ts` / 3600000) * 3600000, `host`, coalesce(`client_ip`, ''), count(*) FROM `access_log_entries` GROUP BY 1, 2, 3;
--> statement-breakpoint
INSERT INTO `traffic_upstream_hourly` (`bucket_start`, `host`, `upstream`, `requests`, `errors`, `duration_ms_sum`) SELECT (`ts` / 3600000) * 3600000, `host`, `upstream`, count(*), sum(`status` >= 500), sum(`duration_ms`) FROM `access_log_entries` WHERE `upstream` IS NOT NULL GROUP BY 1, 2, 3;
