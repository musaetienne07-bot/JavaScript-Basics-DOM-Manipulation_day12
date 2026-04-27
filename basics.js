```javascript
// ===== VARIABLES =====
// Declare variables using let and const
let name = "Your Name";
const age = 18;
let isStudent = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);

// ===== FUNCTIONS =====
// Function to greet a user
function greet(userName) {
    return `Hello, ${userName}! Welcome to JavaScript.`;
}

console.log(greet("Alice"));

// Arrow function (modern syntax)
const calculateArea = (width, height) => width * height;
console.log("Area:", calculateArea(10, 5));

// ===== ARRAYS =====
// Working with arrays
const skills = ["HTML", "CSS", "JavaScript"];

// Add a new skill
skills.push("React");

// Loop through skills
console.log("My Skills:");
skills.forEach((skill, index) => {
    console.log(`${index + 1}. ${skill}`);
});

// ===== OBJECTS =====
// Create an object
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 20,
    skills: ["Python", "JavaScript", "Git"],
    getFullName: function() {
        return `${this.firstName} ${this.lastName}`;
    }
};

console.log("Full Name:", person.getFullName());
console.log("Skills:", person.skills);

// ===== CONDITIONALS =====
// If-else statements
const score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// ===== EXERCISES =====
// TODO: Complete these exercises

// Exercise 1: Write a function that checks if a number is even
function isEven(number) {
    // Your code here
}

// Exercise 2: Write a function that finds the maximum number in an array
function findMax(numbers) {
    // Your code here
}

// Exercise 3: Create an object representing a book with title, author, and pages
const book = {
    // Your code here
};

// Exercise 4: Write a function that filters even numbers from an array
function filterEvenNumbers(numbers) {
    // Your code here
}

// Test your functions
console.log("Is 4 even?", isEven(4));
console.log("Max of [1,5,3,9,2]:", findMax([1,5,3,9,2]));
console.log("Even numbers from [1,2,3,4,5,6]:", filterEvenNumbers([1,2,3,4,5,6]));
```

**Action Steps:**
1. Create `basics.js` in your Day-12 folder
2. Complete the TODO exercises
3. Run the file with Node.js: `node basics.js`
4. Check your console output

---

### Task 2: DOM Manipulation (1.5 hours)

Create an HTML file called `dom-practice.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM Manipulation Practice</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
        }
        .highlight {
            background-color: yellow;
            padding: 5px;
        }
        .box {
            border: 2px solid #333;
            padding: 20px;
            margin: 10px 0;
            border-radius: 8px;
        }
        button {
            background: #667eea;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            margin: 5px;
        }
        button:hover {
            background: #764ba2;
        }
    </style>
</head>
<body>
    <h1 id="main-title">DOM Manipulation Practice</h1>
    
    <div class="box">
        <h2>Section 1: Text Manipulation</h2>
        <p id="demo-text">This is a sample paragraph.</p>
        <button onclick="changeText()">Change Text</button>
        <button onclick="toggleHighlight()">Toggle Highlight</button>
    </div>

    <div class="box">
        <h2>Section 2: Style Manipulation</h2>
        <div id="color-box" style="width: 200px; height: 200px; background: blue;"></div>
        <button onclick="changeColor()">Change Color</button>
    </div>

    <div class="box">
        <h2>Section 3: Creating Elements</h2>
        <ul id="item-list">
            <li>Item 1</li>
            <li>Item 2</li>
        </ul>
        <input type="text" id="new-item" placeholder="Enter new item">
        <button onclick="addItem()">Add Item</button>
    </div>

    <script src="dom-script.js"></script>
</body>
</html>
```

Create `dom-script.js`:

```javascript
// ===== SELECTING ELEMENTS =====
const mainTitle = document.getElementById('main-title');
const demoText = document.getElementById('demo-text');
const colorBox = document.getElementById('color-box');
const itemList = document.getElementById('item-list');
const newItemInput = document.getElementById('new-item');

console.log("Elements selected successfully!");

// ===== MANIPULATING TEXT =====
function changeText() {
    demoText.textContent = "The text has been changed!";
    demoText.style.color = "green";
}

function toggleHighlight() {
    demoText.classList.toggle('highlight');
}

// ===== MANIPULATING STYLES =====
const colors = ['red', 'green', 'blue', 'purple', 'orange', 'pink'];
let colorIndex = 0;

function changeColor() {
    colorIndex = (colorIndex + 1) % colors.length;
    colorBox.style.backgroundColor = colors[colorIndex];
}

// ===== CREATING AND ADDING ELEMENTS =====
function addItem() {
    const itemText = newItemInput.value;
    
    if (itemText.trim() === '') {
        alert('Please enter an item!');
        return;
    }
    
    // Create new list item
    const newLi = document.createElement('li');
    newLi.textContent = itemText;
    
    // Add click event to remove item
    newLi.addEventListener('click', function() {
        this.remove();
    });
    
    // Append to list
    itemList.appendChild(newLi);
    
    // Clear input
    newItemInput.value = '';
}

// Add enter key support for adding items
newItemInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addItem();
    }
});

// ===== CHANGE TITLE ON HOVER =====
mainTitle.addEventListener('mouseenter', function() {
    this.style.color = '#667eea';
});

mainTitle.addEventListener('mouseleave', function() {
    this.style.color = 'black';
});

console.log("All event listeners attached!");
```