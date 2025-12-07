# Vue Pinia Project

This project is a Vue.js application that uses Pinia for state management. It demonstrates the use of Pinia to manage application state effectively, with examples such as a Todo List application.

## What is Pinia?
Pinia is a state management library for Vue.js. It is the official state management solution for Vue 3 and is designed to be simpler and more intuitive than Vuex. Pinia provides a store system that allows you to manage and share state across components in your application.

### Key Features of Pinia:
- **Modular Stores**: Define multiple stores for different parts of your application.
- **TypeScript Support**: Built-in support for TypeScript.
- **Devtools Integration**: Works seamlessly with Vue Devtools.
- **Simpler API**: Easier to use compared to Vuex.

## Project Structure

### Root Files
- **`index.html`**: The main HTML file that serves as the entry point for the application.
- **`package.json`**: Contains project dependencies and scripts.
- **`vite.config.js`**: Configuration file for Vite, the build tool used in this project.
- **`README.md`**: Documentation for the project.

### Folders
- **`public/`**: Contains static assets that are served as-is.
- **`src/`**: Contains the source code for the application.
  - **`App.vue`**: The root component of the application.
  - **`main.js`**: The entry point for the application. Sets up Vue, Pinia, and the router.
  - **`store.js`**: Defines the Pinia store for managing application state.
  - **`style.css`**: Global styles for the application.
  - **`assets/`**: Contains images and other static assets used in the application.
  - **`components/`**: Contains Vue components used in the application.
    - **`Counter.vue`**: A simple counter component demonstrating state management.
    - **`MultipleCounter.vue`**: A component that uses multiple counters.
    - **`ListTodo.vue`**: Displays a list of todos in a table format.
    - **`AddTodo.vue`**: A page for adding new todos.
    - **`UpdateTodo.vue`**: A page for updating existing todos.

## Example Page: Todo List

### Overview
The Todo List feature demonstrates how to use Pinia for managing state in a Vue application. It includes the following pages:

#### 1. Todo List Page
- **Path**: `/todolist`
- Displays all todos in a table format.
- Includes options to update or delete each todo.
- A button to add a new todo is available at the top of the table.

#### 2. Add Todo Page
- **Path**: `/todolist/add`
- Allows users to add a new todo item.

#### 3. Update Todo Page
- **Path**: `/todolist/:id/edit`
- Allows users to update an existing todo item.
- The `id` parameter in the URL specifies which todo to edit.

### Features
- **Add Todo**: Create new todo items.
- **Update Todo**: Edit existing todo items.
- **Delete Todo**: Remove todo items from the list.

### Navigation
- Use the `Add Todo` button on the Todo List page to navigate to the Add Todo page.
- Use the `Update` button next to each todo to navigate to the Update Todo page.

## How to Run the Project
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the application in your browser at `http://localhost:5173`.

## Conclusion
This project demonstrates how to use Vue.js and Pinia to build a simple yet powerful state-managed application. The Todo List example showcases how to manage state, handle routing, and create a user-friendly interface.
