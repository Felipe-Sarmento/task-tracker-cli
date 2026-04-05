# Task Tracker CLI

A command-line task manager built with TypeScript. This project is a solution to the [Task Tracker challenge](https://roadmap.sh/projects/task-tracker) from roadmap.sh.

## About

Task Tracker CLI is a lightweight, dependency-free task management tool for the terminal. Tasks are stored in a local JSON file and can be managed through simple command-line commands. Built with pure TypeScript and Node.js built-in modules.

## Requirements

- **Node.js** 18 or higher
- **pnpm** 10 or higher (or npm/yarn)

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd task-tracker-cli

# Install dependencies
pnpm install

# Build the project
pnpm build

# Make the CLI globally available (optional)
npm link
```

After building, the CLI binary `task-cli` will be available in your PATH.

## Usage

### Basic Syntax

```bash
task-cli <command> [arguments]
```

### Commands

| Command | Arguments | Description |
|---------|-----------|-------------|
| `add` | `"<description>"` | Create a new task with status `todo` |
| `update` | `<id> "<new description>"` | Update an existing task's description |
| `delete` | `<id>` | Delete a task by ID |
| `mark-in-progress` | `<id>` | Mark a task as `in-progress` |
| `mark-done` | `<id>` | Mark a task as `done` |
| `list` | `[todo\|in-progress\|done]` | List all tasks or filter by status |

### Examples

```bash
# Add a new task
task-cli add "Fix the login bug"
# Output: Task added successfully (ID: 1)

# List all tasks
task-cli list
# Output:
# [1] Fix the login bug (todo) - Created: 2026-04-05

# Mark a task as in progress
task-cli mark-in-progress 1
# Output: Task marked as in-progress (ID: 1)

# List only completed tasks
task-cli list done

# Update a task description
task-cli update 1 "Fix the login bug with OAuth"

# Mark task as done
task-cli mark-done 1
# Output: Task marked as done (ID: 1)

# Delete a task
task-cli delete 1
# Output: Task deleted successfully (ID: 1)
```

## Data Persistence

Tasks are automatically saved to a local JSON file at `dist/data/tasks.json`. This file is created automatically when you run the application for the first time.

### Task Data Structure

Each task contains:
- `id` — Unique numeric identifier (auto-incremented)
- `description` — Task text
- `status` — One of: `todo`, `in-progress`, `done`
- `createdAt` — ISO timestamp when the task was created
- `updatedAt` — ISO timestamp of the last modification

## Architecture

The project follows a layered, domain-driven design pattern:

- **Domain Layer** (`src/domain/`) — Core business logic: `Task` entity, `TaskStatus` type, and repository interface
- **Infrastructure Layer** (`src/infra/`) — Persistence implementation using JSON file storage
- **Presentation Layer** (`src/presentation/cli/`) — CLI interface, command routing, and command processors

Each CLI command is implemented as a separate processor class that orchestrates domain and infrastructure layers.

## Development

### Run in Development Mode

```bash
pnpm dev <command> [arguments]
```

This uses `tsx` to compile and run TypeScript on the fly.

### Build

```bash
pnpm build
```

Compiles TypeScript to JavaScript in the `dist/` directory.

## Project Structure

```
src/
├── index.ts                          # CLI entry point
├── domain/
│   ├── entity/
│   │   ├── task.ts                   # Task class
│   │   └── type.ts                   # TaskStatus type and interfaces
│   ├── repository.ts                 # IRepository interface
│   └── factory/
│       └── task.factory.ts           # Task factory
├── infra/
│   └── task.json.repository.ts       # JSON file-based persistence
└── presentation/
    └── cli/
        ├── command.handler.ts        # Command dispatcher
        ├── command.registry.ts       # Command registry
        └── processor/
            ├── add.command.processor.ts
            ├── update.command.processor.ts
            ├── delete.command.processor.ts
            ├── list.command.processor.ts
            ├── mark-done.command.processor.ts
            └── mark-in-progress.command.processor.ts
```

## License

MIT
