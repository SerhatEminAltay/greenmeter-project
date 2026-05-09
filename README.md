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

## Backend Setup

First, go to the backend folder:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Before running the backend, make sure PostgreSQL is installed and a database named `greenmeter` is created.

Database configuration is located in:

```text
backend/src/main/resources/application.properties
```

Example database configuration:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/greenmeter
spring.datasource.username=YOUR_DATABASE_USERNAME
spring.datasource.password=YOUR_DATABASE_PASSWORD
```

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

## Important Note

This project is an academic prototype. The results produced by the system are intended for educational, awareness and pre-assessment purposes only. They should not be considered as official certification, official carbon inventory, or official sustainability ranking outputs.

## Author

Serhat Emin Altay
