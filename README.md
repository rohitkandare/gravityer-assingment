# Assessment Solutions

This repository contains solutions for all four assessment questions covering DSA, MongoDB Aggregation, and React development.

## 📋 Table of Contents

1. [Question 1: Longest Increasing Subsequence (DSA)](#question-1-longest-increasing-subsequence)
2. [Question 2: Two Sum (DSA)](#question-2-two-sum)
3. [Question 3: MongoDB Aggregation](#question-3-mongodb-aggregation)
4. [Question 4: React Todo App](#question-4-react-todo-app)

---

## Question 1: Longest Increasing Subsequence

**Problem**: Given an array of integers, return the length of the longest increasing subsequence.

**Solution**: `question1_longest_increasing_subsequence.js`

### Features:
- ✅ O(n log n) time complexity using binary search
- ✅ Comprehensive error handling
- ✅ Multiple test cases
- ✅ Returns both length and actual subsequence

### How to run:
```bash
node question1_longest_increasing_subsequence.js
```

### Example:
```javascript
const nums = [10, 9, 2, 5, 3, 7, 101, 18];
const result = lengthOfLIS(nums); // Returns 4
const subsequence = getLongestIncreasingSubsequence(nums); // Returns [2, 3, 7, 101]
```

---

## Question 2: Two Sum

**Problem**: Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`.

**Solution**: `question2_two_sum.js`

### Features:
- ✅ O(n) time complexity using hash map
- ✅ Comprehensive error handling
- ✅ Performance testing
- ✅ Two implementations (Map and Object)

### How to run:
```bash
node question2_two_sum.js
```

### Example:
```javascript
const nums = [2, 7, 11, 15];
const target = 9;
const result = twoSum(nums, target); // Returns [0, 1]
```

---

## Question 3: MongoDB Aggregation

**Problem**: Calculate total revenue and average price by store and month from a sales collection.

**Solution**: `question3_mongodb_aggregation.js`

### Features:
- ✅ Complete aggregation pipeline
- ✅ Multiple calculation methods
- ✅ Sample data for testing
- ✅ Detailed documentation

### Aggregation Pipeline Stages:
1. `$unwind` - Flattens items array
2. `$addFields` - Calculates revenue and extracts month
3. `$group` - Groups by store and month
4. `$addFields` - Calculates weighted average price
5. `$project` - Formats final output
6. `$sort` - Sorts by store and month

### Expected Output:
```json
[
  {
    "store": "Store A",
    "month": "2024-06",
    "totalRevenue": 230.0,
    "averagePrice": 15.0
  },
  {
    "store": "Store B",
    "month": "2024-06",
    "totalRevenue": 150.0,
    "averagePrice": 12.5
  }
]
```

### How to run:
```bash
node question3_mongodb_aggregation.js
```

---

## Question 4: React Todo App

**Problem**: Build a dynamic to-do list application with add, complete, delete, filter, and persist functionality.

**Solution**: `question4_react_todo_app/`

### Features:
- ✅ Add new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks with confirmation
- ✅ Filter by all, completed, and pending
- ✅ Local storage persistence
- ✅ API integration (dummyjson.com)
- ✅ Modern, responsive UI
- ✅ Smooth animations
- ✅ Error handling

### Components:
- `TodoApp` - Main component with state management
- `AddTodo` - Form for adding new tasks
- `TodoList` - Container for todo items
- `TodoItem` - Individual todo with toggle/delete
- `Filter` - Filter buttons for different views

### How to run:

1. **Navigate to the React app directory:**
```bash
cd question4_react_todo_app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Open your browser and visit:**
```
http://localhost:3000
```

### Key Features:

#### 🎨 Modern UI
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Responsive design for all devices
- Glassmorphism effects

#### 📱 Responsive Design
- Mobile-first approach
- Adaptive layouts
- Touch-friendly interactions

#### 💾 Data Persistence
- Local storage integration
- Automatic saving
- Data recovery on page refresh

#### 🔄 Real-time Updates
- Instant UI updates
- Optimistic updates
- Loading states

#### 🎯 User Experience
- Confirmation dialogs for deletions
- Character count for input
- Loading animations
- Empty state messages

#### 🛡️ Error Handling
- API error handling
- Input validation
- Graceful fallbacks

### API Integration:
The app fetches initial todos from `https://dummyjson.com/todos` and stores them locally. Users can add, modify, and delete todos, with all changes persisted to localStorage.

---

## 🚀 Quick Start

### Run All DSA Solutions:
```bash
# Question 1
node question1_longest_increasing_subsequence.js

# Question 2
node question2_two_sum.js

# Question 3
node question3_mongodb_aggregation.js
```

### Run React Todo App:
```bash
cd question4_react_todo_app
npm install
npm start
```

---

## 📊 Performance Analysis

### Question 1: Longest Increasing Subsequence
- **Time Complexity**: O(n log n)
- **Space Complexity**: O(n)
- **Algorithm**: Patience sorting with binary search

### Question 2: Two Sum
- **Time Complexity**: O(n)
- **Space Complexity**: O(n)
- **Algorithm**: Hash map approach

### Question 3: MongoDB Aggregation
- **Efficiency**: Optimized pipeline with minimal stages
- **Scalability**: Handles large datasets efficiently
- **Flexibility**: Multiple calculation methods

### Question 4: React Todo App
- **Performance**: Optimized re-renders with React hooks
- **Storage**: Efficient localStorage usage
- **Network**: Minimal API calls with caching

---

## 🛠️ Technologies Used

- **JavaScript (ES6+)**
- **React 18**
- **CSS3 with animations**
- **MongoDB Aggregation**
- **Local Storage API**
- **Fetch API**

---

## 📝 Notes

- All solutions include comprehensive error handling
- Code is well-documented with clear comments
- Solutions follow best practices and modern conventions
- React app includes accessibility features
- All solutions are production-ready

---

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE). 