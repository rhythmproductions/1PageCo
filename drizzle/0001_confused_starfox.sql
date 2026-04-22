CREATE TABLE `adminSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`settingKey` varchar(100) NOT NULL,
	`settingValue` text,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `adminSettings_id` PRIMARY KEY(`id`),
	CONSTRAINT `adminSettings_settingKey_unique` UNIQUE(`settingKey`)
);
--> statement-breakpoint
CREATE TABLE `clients` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`businessName` varchar(255) NOT NULL,
	`subdomain` varchar(100) NOT NULL,
	`planType` enum('basic','plus') NOT NULL,
	`billingCycle` enum('monthly','annual') NOT NULL,
	`status` enum('active','cancelled','suspended','pending') NOT NULL DEFAULT 'pending',
	`stripeCustomerId` varchar(255),
	`stripeSubscriptionId` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `clients_id` PRIMARY KEY(`id`),
	CONSTRAINT `clients_subdomain_unique` UNIQUE(`subdomain`)
);
--> statement-breakpoint
CREATE TABLE `onboardingResponses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientId` int NOT NULL,
	`responses` json NOT NULL,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `onboardingResponses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `payments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientId` int NOT NULL,
	`stripePaymentIntentId` varchar(255),
	`amount` int NOT NULL,
	`currency` varchar(10) DEFAULT 'USD',
	`paymentType` enum('setup_fee','monthly','annual') NOT NULL,
	`status` enum('pending','succeeded','failed') NOT NULL,
	`invoiceUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `payments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `supportTickets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientId` int NOT NULL,
	`subject` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`status` enum('open','in_progress','resolved','closed') NOT NULL DEFAULT 'open',
	`priority` enum('low','normal','high') NOT NULL DEFAULT 'normal',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`resolvedAt` timestamp,
	CONSTRAINT `supportTickets_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ticketMessages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ticketId` int NOT NULL,
	`userId` int NOT NULL,
	`message` text NOT NULL,
	`isAdmin` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ticketMessages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `websiteAnalytics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`websiteId` int NOT NULL,
	`date` timestamp NOT NULL,
	`pageViews` int DEFAULT 0,
	`uniqueVisitors` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `websiteAnalytics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `websiteImages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`websiteId` int NOT NULL,
	`imageType` enum('logo','hero','gallery') NOT NULL,
	`fileUrl` varchar(500) NOT NULL,
	`fileName` varchar(255),
	`fileSize` int,
	`displayOrder` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `websiteImages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `websites` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientId` int NOT NULL,
	`templateId` int NOT NULL,
	`status` enum('draft','pending_approval','published') NOT NULL DEFAULT 'draft',
	`businessName` varchar(255) NOT NULL,
	`businessDescription` text,
	`industry` varchar(100),
	`tagline` varchar(255),
	`email` varchar(255),
	`phone` varchar(50),
	`address` text,
	`city` varchar(100),
	`state` varchar(100),
	`zip` varchar(20),
	`country` varchar(100),
	`businessHours` json,
	`facebookUrl` varchar(255),
	`instagramUrl` varchar(255),
	`twitterUrl` varchar(255),
	`linkedinUrl` varchar(255),
	`ctaText` varchar(255),
	`ctaButtonText` varchar(100),
	`metaTitle` varchar(255),
	`metaDescription` text,
	`customTrackingCode` text,
	`contactFormEnabled` boolean DEFAULT false,
	`contactFormEmail` varchar(255),
	`googleMapEnabled` boolean DEFAULT false,
	`instagramWidgetEnabled` boolean DEFAULT false,
	`instagramHandle` varchar(100),
	`reviewWidgetEnabled` boolean DEFAULT false,
	`reviewWidgetCode` text,
	`googleAnalyticsId` varchar(100),
	`publishedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `websites_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','client') NOT NULL DEFAULT 'client';--> statement-breakpoint
ALTER TABLE `clients` ADD CONSTRAINT `clients_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `onboardingResponses` ADD CONSTRAINT `onboardingResponses_clientId_clients_id_fk` FOREIGN KEY (`clientId`) REFERENCES `clients`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `payments` ADD CONSTRAINT `payments_clientId_clients_id_fk` FOREIGN KEY (`clientId`) REFERENCES `clients`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `supportTickets` ADD CONSTRAINT `supportTickets_clientId_clients_id_fk` FOREIGN KEY (`clientId`) REFERENCES `clients`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `ticketMessages` ADD CONSTRAINT `ticketMessages_ticketId_supportTickets_id_fk` FOREIGN KEY (`ticketId`) REFERENCES `supportTickets`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `ticketMessages` ADD CONSTRAINT `ticketMessages_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `websiteAnalytics` ADD CONSTRAINT `websiteAnalytics_websiteId_websites_id_fk` FOREIGN KEY (`websiteId`) REFERENCES `websites`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `websiteImages` ADD CONSTRAINT `websiteImages_websiteId_websites_id_fk` FOREIGN KEY (`websiteId`) REFERENCES `websites`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `websites` ADD CONSTRAINT `websites_clientId_clients_id_fk` FOREIGN KEY (`clientId`) REFERENCES `clients`(`id`) ON DELETE cascade ON UPDATE no action;