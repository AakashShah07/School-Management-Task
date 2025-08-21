# School Management API


A Node.js RESTful API for managing school information with geolocation capabilities. This API allows you to add schools with their geographical coordinates and retrieve schools sorted by proximity to a specified location.
## Features
Features
* Add new schools with name, address, and geographical coordinates

* Retrieve all schools sorted by proximity to a user's location

* Input validation for all API requests

* Comprehensive error handling

* CORS enabled for cross-origin requests

* Environment-based configuration


## Tech StackTech Stack
* Node.js - JavaScript runtime environment

* Express.js - Web framework for Node.js

* MySQL - Relational database management system

* mysql2 - MySQL client for Node.js

* dotenv - Environment variable management

* CORS - Cross-Origin Resource Sharing middleware


## SetUp Instructions

### 1 Clone the Repository

```bash
git clone https://github.com/AakashShah07/School-Management-Task

cd School-Management-Task
```

### 2 Install Depedencies

```bash
npm install 
```

### 3 Create the schools table 

```bash
CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4 create .env file 

```bash
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=school_management
PORT=3000
```

### 5 Start the application

```bash
npm start
```

### 6 For deployment

```bash
npm run dev
```
## Demo

### API Endpoints


### Sample cURL for adding school

```bash
curl --location 'http://localhost:3000/addSchool' \
--header 'Content-Type: application/json' \
--data '{
  "name": "Greenwood High School",
  "address": "123 Education Street, Knowledge City",
  "latitude": 40.7128,
  "longitude": -74.0060
}'


```
###  cURL for get details

```bash
curl --location 'http://localhost:3000/listSchools?latitude=40.7128&longitude=-74.0060'


```