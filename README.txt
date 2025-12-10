# TaskFlow - Modern Task Management System

A beautiful, fully-featured task management application built with Java Spring Boot and modern web technologies.

## Tech Stack

- **Backend**: Java 17, Spring Boot 3.2.5, Spring Data JPA, Lombok
- **Database**: H2 (In-memory, no setup required)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Build Tool**: Maven

## Features

✨ **Modern UI** - Beautiful, responsive interface with dark-themed sidebar
📋 **Task Management** - Create, read, update, and delete tasks
🔍 **Search & Filter** - Search by title, description, or assignee
📊 **Statistics** - View task counts by status
🎨 **Multiple Views** - Grid and list view options
📅 **Due Dates** - Set and track task deadlines
👤 **Assignee Tracking** - Assign tasks to team members
✅ **Status Management** - TODO, In Progress, Done with quick status change
🔔 **Notifications** - Toast notifications for user feedback
📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
⚡ **Auto-Refresh** - Tasks refresh automatically every 30 seconds

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- Windows (PowerShell), macOS (Terminal), or Linux (Bash)

## Installation & Setup

### Step 1: Navigate to Project Directory
```powershell
cd "d:\YASH personal\Real-Time-Projects\taskflow_project"
```

### Step 2: Build the Project
```powershell
mvn clean install
```

### Step 3: Run the Application
```powershell
mvn spring-boot:run
```

The application will start and be available at: **http://localhost:8080**

## Usage

1. **Open Browser**: Navigate to http://localhost:8080
2. **Create Task**: Click "+ New Task" button
3. **Fill Details**: Enter title (required), description, assignee, status, and due date
4. **Save**: Click "Create Task"
5. **View Tasks**: Tasks are displayed in grid or list view
6. **Search**: Use search box to find tasks
7. **Filter**: Click sidebar buttons to filter by status
8. **Edit Task**: Click ✏️ Edit button on task card
9. **Change Status**: Click ⤴️ Status button to cycle through statuses
10. **Delete Task**: Click 🗑️ Delete button (with confirmation)

## API Endpoints

All endpoints are prefixed with `/api/tasks`

### Get All Tasks
```
GET /api/tasks
```

### Get Task by ID
```
GET /api/tasks/{id}
```

### Search Tasks
```
GET /api/tasks/search?keyword=searchTerm
```

### Filter by Status
```
GET /api/tasks/status/{status}
```
Status values: TODO, IN_PROGRESS, DONE

### Filter by Assignee
```
GET /api/tasks/assignee/{assignee}
```

### Create Task
```
POST /api/tasks
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description",
  "assignee": "John Doe",
  "status": "TODO",
  "dueDate": "2025-12-31T18:00:00"
}
```

### Update Task
```
PUT /api/tasks/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "assignee": "Jane Doe",
  "status": "IN_PROGRESS",
  "dueDate": "2025-12-25T18:00:00"
}
```

### Delete Task
```
DELETE /api/tasks/{id}
```

## Project Structure

```
taskflow_project/
├── pom.xml
├── README.txt (this file)
└── src/
    └── main/
        ├── java/com/example/taskflow/
        │   ├── Task.java                 (Entity model with Lombok)
        │   ├── TaskStatus.java           (Enum: TODO, IN_PROGRESS, DONE)
        │   ├── TaskRepository.java       (Data access layer with custom queries)
        │   ├── TaskService.java          (Business logic layer)
        │   ├── TaskController.java       (REST API endpoints)
        │   ├── TaskNotFoundException.java (Custom exception)
        │   └── TaskflowApplication.java  (Spring Boot entry point)
        └── resources/
            ├── application.properties     (H2 database configuration)
            └── static/
                ├── index.html            (Main UI)
                ├── styles.css            (Beautiful styling)
                └── app.js                (Advanced JavaScript)
```

## Key Improvements Made

### Backend Enhancements
- ✅ Replaced MySQL with H2 (no database setup needed!)
- ✅ Added Lombok annotations for cleaner code
- ✅ Created custom `TaskNotFoundException` for better error handling
- ✅ Enhanced `TaskService` with search and filter methods
- ✅ Added new API endpoints for filtering and searching
- ✅ Implemented proper error handling in `TaskController`
- ✅ Added `@PrePersist` and `@PreUpdate` for automatic timestamp management

### Frontend Enhancements
- ✅ Modern, professional UI with gradient sidebar
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Beautiful card-based task display
- ✅ Grid and list view options
- ✅ Advanced search across all task fields
- ✅ Quick status change (TODO → In Progress → Done)
- ✅ Toast notifications for all actions
- ✅ Statistics dashboard with task counts
- ✅ Smooth animations and transitions
- ✅ Dark-themed professional styling
- ✅ Auto-refresh every 30 seconds
- ✅ Modal form for creating/editing tasks
- ✅ Empty state handling

## Database Notes

The application uses **H2** in-memory database by default:
- No MySQL installation needed
- Data persists during application session
- Data resets when application restarts
- Perfect for testing and development

To use persistent storage, update `application.properties`:
```properties
spring.datasource.url=jdbc:h2:file:./taskflow
spring.h2.console.enabled=true
```

## H2 Console

While the app is running, you can access H2 Console at:
**http://localhost:8080/h2-console**

Connection details:
- JDBC URL: `jdbc:h2:mem:taskflow`
- Username: `sa`
- Password: (leave empty)

## Troubleshooting

### Port 8080 Already in Use
```powershell
# Add to application.properties:
server.port=8081
```

### Build Fails
```powershell
# Clear Maven cache
mvn clean
mvn install
```

### Tasks Not Loading
1. Check browser console (F12)
2. Ensure backend is running on port 8080
3. Check server logs for errors
4. Try refreshing the page

### Database Reset
Delete the file `taskflow.mv.db` if using file-based H2

## Future Enhancements

- 🔐 User authentication and authorization
- 🏷️ Task categories and tags
- 👥 Team collaboration features
- 📧 Email notifications
- 📎 File attachments
- 💬 Task comments
- 📊 Advanced analytics
- 🌙 Dark/Light theme toggle
- 📱 Mobile app

## Useful Commands

### Clean rebuild
```powershell
mvn clean install
```

### Run with specific port
```powershell
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=8081"
```

### Run tests
```powershell
mvn test
```

### Package for deployment
```powershell
mvn package
java -jar target/taskflow-0.0.1-SNAPSHOT.jar
```

## Author

Yash - Real-Time-Projects

## License

This project is open source and available under the MIT License.

---

**Enjoy managing your tasks with TaskFlow!** 🚀
