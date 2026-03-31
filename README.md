# Bookings App

Simple full-stack hotel booking viewer built with React Native, Expo, Node.js, Express, and MySQL.

This project shows that I can build a clean mobile frontend, connect it to a REST API, and fetch live data from a relational database without overcomplicating the architecture.

## Why This Project Matters

- Built a complete frontend + backend + database flow
- Connected a mobile app to a live Express API
- Queried MySQL using `mysql2/promise`
- Kept the project simple, readable, and easy to run

## Project Structure

- `bookings-frontend` - Expo React Native mobile UI
- `bookings-backend` - Express and MySQL API layer
- `db/schema.sql` - MySQL schema and seed data

## What It Does

- Reads hotel booking records from MySQL
- Exposes them through `GET /bookings`
- Displays guest name, room number, and check-in date in a mobile app

## API

- Port: `4005`
- Endpoint: `GET /bookings`

## Tech Stack

- Frontend: React Native, Expo
- Backend: Node.js, Express
- Database: MySQL
- Connection layer: `mysql2`

## Run It

1. Import `db/schema.sql` into MySQL
2. Add database values in `bookings-backend/.env`
3. Start backend from `bookings-backend`
4. Start frontend from `bookings-frontend`

## Recruiter Note

This app reflects how I like to build: small, practical, and production-minded. I focus on clear structure, clean data flow, and features that work end to end.
