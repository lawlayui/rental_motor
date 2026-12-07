# Rental Motor

A backend REST API for motorcycle rental management built with TypeScript, Express, and Prisma ORM backed by MariaDB.

## Prerequisites

*   [Docker](https://docs.docker.com/get-docker/) installed on your machine.
*   A running MariaDB database instance (either on the host machine or in a separate container).

## Installation & Running with Docker

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/lawlayui/rental_motor.git](https://github.com/lawlayui/rental_motor.git)
    cd rental_motor
    ```

2.  **Configure environment variables:**
    Copy the example environment file and fill in your MariaDB credentials.
    ```bash
    cp .env.example .env
    ```

3.  **Build the Docker image:**
    ```bash
    docker build -t rental-motor .
    ```

4.  **Run the application container:**
    ```bash
    docker run -d -p 3000:3000 --env-file .env --name rental-motor-app rental-motor
    ```
    The API will be accessible at `http://localhost:3000`.

## Environment Configuration (.env)

| Variable | Required | Example Value | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | No | `3000` | Port on which the Express server listens. |
| `DATABASE_URL` | Yes | `mysql://user:password@host.docker.internal:3306/rental_motor` | Connection URL for the MariaDB database. |

> **Note:** If MariaDB is running directly on your host machine (outside Docker), use `host.docker.internal` as the database host in `DATABASE_URL` so the container can connect to it.

## Project Structure

```text
rental_motor/
├── prisma/          # Prisma schema and database migrations
├── src/             # TypeScript source code (routes, controllers, services)
├── .dockerignore    # Files and folders excluded from Docker builds
├── .gitignore       # Files and folders ignored by Git
├── Dockerfile       # Multi-stage Docker build configuration
├── package.json     # Project dependencies and scripts
└── tsconfig.json    # TypeScript compiler configuration
```

## Useful Docker Commands

- View application logs:

```bash
docker logs -f rental-motor-app
```

- Run Prisma database migrations inside the container:

```bash
docker exec -it rental-motor-app npx prisma migrate deploy
```

- Stop and remove the container: 

```bash
docker stop rental-motor-app && docker rm rental-motor-app
```
