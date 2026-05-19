# Greenmeter Project

Greenmeter Project is a web-based sustainability assessment platform developed as a graduation project. The platform provides different modules that allow users to evaluate sustainability-related topics through a single web application.

## Project Modules

The project consists of four main modules:

- Carbon Footprint Calculation
- LEED Pre-Assessment
- UI GreenMetric Evaluation
- Sustainability Awareness Test

## Technologies Used

### Frontend

- React
- JavaScript
- Vite
- CSS

### Backend

- Java
- Spring Boot
- Spring Data JPA
- REST API

### Database

- PostgreSQL

## Project Structure

```text
greenmeter-project/
├── backend/
└── frontend/
```

## Requirements

Before running the project, the following tools should be installed on the computer:

- Java JDK 21
- Node.js and npm
- PostgreSQL
- IntelliJ IDEA or another Java IDE
- VS Code or another code editor

## Database Setup

This project uses PostgreSQL as the database system. Before running the backend application, PostgreSQL must be installed and a database named `greenmeter` must be created.

After installing PostgreSQL, open pgAdmin 4 and create a new database with the following name:

```text
greenmeter
```

The backend application connects to this database using the configuration defined in:

```text
backend/src/main/resources/application.properties
```

The `application.properties` file should be configured as follows:

```properties
spring.application.name=backend

# PostgreSQL Database Connection
spring.datasource.url=jdbc:postgresql://localhost:5432/greenmeter
spring.datasource.username=YOUR_POSTGRESQL_USERNAME
spring.datasource.password=YOUR_POSTGRESQL_PASSWORD
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

The value of `YOUR_POSTGRESQL_PASSWORD` and `YOUR_POSTGRESQL_USERNAME` should be replaced with the password and username defined during the PostgreSQL installation.

### Important Database Notes

- PostgreSQL must be running on port `5432`.
- The database name must be exactly `greenmeter`.
- When the backend runs successfully, Hibernate automatically creates or updates the required database tables because `spring.jpa.hibernate.ddl-auto=update` is enabled.

## Backend Setup

First, go to the backend folder:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Alternatively, the backend can be opened in IntelliJ IDEA and run from the `BackendApplication.java` file.

If the backend starts successfully, the console should show that Tomcat is running on port `8080`.

## Frontend Setup

First, go to the frontend folder:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Run the frontend application:

```bash
npm run dev
```

The frontend will usually run on:

```text
http://localhost:5173/
```

## Running the Full Project

To run the full system locally:

1. Start PostgreSQL.
2. Create the `greenmeter` database.
3. Update the database password in `application.properties`.
4. Run the backend application.
5. Run the frontend application.
6. Open the frontend URL in the browser.

## Important Note

This project is an academic prototype. The results produced by the system are intended for educational, awareness and pre-assessment purposes only. They should not be considered as official certification, official carbon inventory, or official sustainability ranking outputs.

## Author

Serhat Emin Altay
