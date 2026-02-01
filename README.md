# PTA Sample

A Ruby on Rails sample application for managing microposts with categories.

[日本語版 README はこちら](README.ja.md)

## Overview

This application provides full CRUD (Create, Read, Update, Delete) functionality for:
- **Categories**: Organize content with custom categories
- **Microposts**: Create posts associated with categories

## System Requirements

- **Docker**: Required for running the application
- **Docker Compose**: For orchestrating the development environment
- **Node.js**: Required for Playwright tests (installed on host machine)

The application uses:
- **Ruby version**: 4.0.1
- **Rails version**: 8.1.2
- **Database**: SQLite3

## Getting Started

### 1. Build the Docker Image

Build the application container (this will also install Ruby dependencies):

```bash
docker compose build
```

### 2. Install Testing Dependencies

Install Node.js dependencies for testing (on host machine):

```bash
npm install
```

### 3. Database Setup

Create and initialize the database:

```bash
# Create the database
docker compose run --rm app rails db:create

# Run migrations
docker compose run --rm app rails db:migrate

# (Optional) Seed the database with sample data
docker compose run --rm app rails db:seed
```

### 4. Start the Application

Start the Rails development server:

```bash
docker compose up
```

The application will be available at [http://localhost:3000](http://localhost:3000)

To stop the application, press `Ctrl+C` or run:

```bash
docker compose down
```

## Features

### Categories
- Create new categories with custom names
- View all categories in a list
- Edit existing categories
- Delete categories

### Microposts
- Create microposts with content and category selection
- View all microposts with associated categories
- Edit micropost content and categories
- Delete microposts

## Testing

This project uses [Playwright](https://playwright.dev/) for end-to-end testing.

### Test Suite

The test suite includes:
- **Homepage Tests** (3 tests): Navigation and homepage functionality
- **Category CRUD Tests** (4 tests): Full CRUD operations for categories
- **Micropost CRUD Tests** (4 tests): Full CRUD operations for microposts

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Open Playwright UI mode
npm run test:ui

# Show test report
npm run test:report
```

### Test Files Location

All test files are located in the `e2e/` directory:
- `e2e/homepage-navigation-links.spec.ts`
- `e2e/should-navigate-to-category-page.spec.ts`
- `e2e/should-navigate-to-micropost-page.spec.ts`
- `e2e/should-create-new-category.spec.ts`
- `e2e/should-display-category-list.spec.ts`
- `e2e/should-edit-existing-category.spec.ts`
- `e2e/should-delete-category.spec.ts`
- `e2e/should-create-new-micropost.spec.ts`
- `e2e/should-display-micropost-list.spec.ts`
- `e2e/should-edit-existing-micropost.spec.ts`
- `e2e/should-delete-micropost.spec.ts`

### Test Plan

A detailed test plan is available at [tests/pta-sample.plan.md](tests/pta-sample.plan.md)

## Project Structure

```
pta-sample/
├── app/
│   ├── controllers/      # Application controllers
│   ├── models/           # ActiveRecord models
│   └── views/            # View templates
├── db/
│   ├── migrate/          # Database migrations
│   └── schema.rb         # Database schema
├── e2e/                  # Playwright end-to-end tests
├── tests/                # Test plans and documentation
├── config/               # Application configuration
└── public/               # Static assets
```

## Development

### Database Reset

To reset the database:

```bash
docker compose run --rm app rails db:reset
```

This will drop the database, recreate it, run migrations, and seed it.

### Console

To open the Rails console:

```bash
docker compose run --rm app rails console
```

### Updating Dependencies

If you modify the Gemfile, rebuild the Docker image:

```bash
docker compose build
```

Or install new gems without rebuilding:

```bash
docker compose run --rm app bundle install
```

### Running Commands in Container

To run any Rails command inside the container:

```bash
docker compose run --rm app rails <command>
```

For example:
```bash
# Generate a new model
docker compose run --rm app rails generate model Post title:string

# Run a specific migration
docker compose run --rm app rails db:migrate:status
```

### Viewing Logs

To view application logs:

```bash
docker compose logs -f app
```

## License

This project is available for educational and demonstration purposes.
