# Vehicle Manager Full Stack App

This repository contains a minimal end-to-end full stack application with a C# .NET Core Web API backend and an Angular frontend.

## Project Structure

The project has been separated into two main folders:
- `api/` - The .NET Core 8 Web API
- `frontend/` - The Angular frontend application

## Prerequisites

- [.NET 8.0 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v22+ recommended)
- npm (comes with Node.js)

## How to run the API

1. Open a terminal and navigate to the `api` folder:
   ```bash
   cd api
   ```
2. Run the application:
   ```bash
   dotnet run --urls "http://localhost:5000"
   ```
3. The API will be available at `http://localhost:5000/api/vehicles`.
4. (Optional) You can browse the Swagger UI at `http://localhost:5000/swagger`.

## How to run the Frontend

1. Open a new terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:4200`.

## Assumptions Made & Implementation Details

- **Persistance**: Data is stored using an in-memory list. All data will be reset once the API restarts.
- **Thread Safety**: Access to the in-memory static list and the identity counter is protected by a standard object `lock` to ensure thread-safety during concurrent requests.
- **Security Validation:** 
  - The API performs data validation checking for required fields, field lengths, and a reasonable year range (1886-2100).
  - The API explicitly HTML escapes stored strings using `WebUtility.HtmlEncode()` to prevent any stored Cross-Site Scripting (XSS).
  - Angular will provide a second layer of defense by DOM-escaping string bounds data on rendering.
- **Styling**: As requested, the UI is kept entirely functional and minimal, using standard HTML structure and plain vanilla CSS without leveraging Bootstrap, Tailwind, or Angular Material.
