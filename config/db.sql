-- Active: 1755252366615@@127.0.0.1@3306@power_tool


CREATE TABLE `user`(
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NULL,
    `phone_number` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `is_active` BOOLEAN NOT NULL,
    `role` ENUM('client', 'owner') NOT NULL,
    `address` VARCHAR(255) NOT NULL
);


CREATE TABLE `district`(
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL
);
CREATE TABLE `shop`(
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `owner_id` INT UNSIGNED NOT NULL,
    Foreign Key (owner_id) REFERENCES user(id),
    `phone_number` VARCHAR(255) NOT NULL,
    `district_id` INT UNSIGNED NOT NULL,
    Foreign Key (district_id) REFERENCES district(id),
    `address` VARCHAR(255) NOT NULL,
    `location` VARCHAR(255) NOT NULL
);
CREATE TABLE `shop_tool`(
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `shop_id` INT UNSIGNED NOT NULL,
    Foreign Key (shop_id) REFERENCES shop(id),
    `tool_id` INT UNSIGNED NOT NULL,
    Foreign Key (tool_id) REFERENCES tool(id),
    `rent_price` DECIMAL(8, 2) NOT NULL
);
CREATE TABLE `tool`(
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `brand` VARCHAR(255) NOT NULL,
    `description` TEXT NOT NULL,
    `tool_price` DECIMAL(8, 2) NOT NULL
);
CREATE TABLE `order`(
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `client_id` INT UNSIGNED NOT NULL,
    Foreign Key (client_id) REFERENCES user(id),
    `shop_tool_id` INT UNSIGNED NOT NULL,
    Foreign Key (shop_tool_id) REFERENCES shop_tool(id),
    `order_date` DATE NOT NULL,
    `period` INT NOT NULL,
    `tool_price` DECIMAL(8, 2) NOT NULL
);

CREATE TABLE `identification`(
    `id` INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NULL,
    `phone_number` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `password` VARCHAR(255) NOT NULL
);



