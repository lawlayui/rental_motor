-- CreateTable
CREATE TABLE `Motors` (
    `id` VARCHAR(191) NOT NULL,
    `plate_number` VARCHAR(191) NOT NULL,
    `model` VARCHAR(191) NOT NULL,
    `status` ENUM('AVAILABLE', 'NOT_AVAILABLE') NOT NULL DEFAULT 'AVAILABLE',

    UNIQUE INDEX `Motors_plate_number_key`(`plate_number`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Renters` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `nik` VARCHAR(191) NOT NULL,
    `kk_number` VARCHAR(191) NOT NULL,
    `sim_number` VARCHAR(191) NOT NULL,
    `is_verified` BOOLEAN NOT NULL DEFAULT false,

    UNIQUE INDEX `Renters_email_key`(`email`),
    UNIQUE INDEX `Renters_nik_key`(`nik`),
    UNIQUE INDEX `Renters_kk_number_key`(`kk_number`),
    UNIQUE INDEX `Renters_sim_number_key`(`sim_number`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Rentals` (
    `id` VARCHAR(191) NOT NULL,
    `motor_id` VARCHAR(191) NOT NULL,
    `renter_id` VARCHAR(191) NOT NULL,
    `start_at` DATETIME(3) NOT NULL,
    `due_at` DATETIME(3) NOT NULL,
    `returned_at` DATETIME(3) NOT NULL,
    `status` ENUM('ACTIVE', 'RETURNED') NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Rentals` ADD CONSTRAINT `Rentals_motor_id_fkey` FOREIGN KEY (`motor_id`) REFERENCES `Motors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Rentals` ADD CONSTRAINT `Rentals_renter_id_fkey` FOREIGN KEY (`renter_id`) REFERENCES `Renters`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
