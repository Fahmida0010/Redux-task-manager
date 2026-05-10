
# Redux Task Manager

A simple Task Management application built with Next.js and Redux Toolkit for learning global state management using Redux.

---

## 🚀 Features

- Add Task
- Delete Task
- Mark Task as Completed
- Filter Tasks
  - All
  - Completed
  - Pending
- Global State Management with Redux Toolkit
- Clean and Minimal UI

---

## 🛠️ Tech Stack

- Next.js
- React
- Redux Toolkit
- React Redux
- Tailwind CSS

---

## 📁 Folder Structure

```bash
src/
│
├── app/
│   ├── layout.js
│   ├── page.js
│   └── providers.js
│
├── redux/
│   ├── store.js
│   │
│   └── features/
│       └── tasks/
│           └── taskSlice.js
│
├── components/
│   ├── AddTask.jsx
│   ├── TaskList.jsx
│   ├── TaskItem.jsx
│   └── FilterButtons.jsx
│

````

---

## ⚡ Installation

Clone the repository:

```bash
git clone https://github.com/Fahmida0010/Redux-task-manager.git
```

Go to the project folder:

```bash
cd redux-task-manager
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## 📚 Redux Concepts Used

This project helps practice:

* Redux Store
* Redux Slice
* Reducers
* Actions
* Dispatch
* useSelector
* useDispatch
* Immutable State Updates
* Global State Management

---

## 🔄 Redux Flow

```txt
Component
   ↓
dispatch(action)
   ↓
slice reducer
   ↓
store update
   ↓
useSelector
   ↓
UI re-render
```

---

## 🎯 Project Goal

The main purpose of this project is to understand how Redux Toolkit works in a real React/Next.js application without adding complex 
backend or authentication systems.

---

## 💡 Future Improvements

* Edit Task
* Task Priority
* Due Date
* Dark Mode
* Local Storage Persistence
* Drag & Drop
* Async API with Redux Thunk

---

## 📖 Official Documentation

* Next.js → [https://nextjs.org/docs](https://nextjs.org/docs)
* Redux Toolkit → [https://redux-toolkit.js.org/](https://redux-toolkit.js.org/)
* React Redux → [https://react-redux.js.org/](https://react-redux.js.org/)

---

## 👨‍💻 Author

Built for learning Redux Toolkit with Next.js.

```
```
