        // Topic: Alerts
        alert("Welcome to the JavaScript Assignment 1 | Demonstaring all the topics include in the manual.");
        
        // Topic: Variables for string
        let welcomeMessage = "Welcome to the playground!";
        console.log(welcomeMessage);
        
        // Topic: Variables name illegal and legal
        let legalVariable = "This is a properly named variable";
        // let 2illegalVariable = "This would cause an error"; // Illegal variable name
        // let var = "This is also illegal"; // Using reserved keyword
        
        // Topic: Arrays
        let historyArray = [];
        
        function addToHistory(operation, result) {
            // Topic: Arrays and loop
            historyArray.push({operation, result});
            
            let historyHTML = "";
            for (let i = 0; i < historyArray.length; i++) {
                historyHTML += `<div>[${i+1}] ${historyArray[i].operation} = ${historyArray[i].result}</div>`;
            }
            
            // Topic: Input output statements
            document.getElementById("historyOutput").innerHTML = historyHTML || "No operations yet";
        }
        
        function analyzeNumber() {
            // Topic: Variables for numbers
            let inputNumber = parseFloat(document.getElementById("numberInput").value);
            let output = "";
            
            // Topic: if, else if and testing series of condition
            if (isNaN(inputNumber)) {
                output = "Please enter a valid number";
            } else if (inputNumber > 0) {
                output = `The number ${inputNumber} is positive. `;
                
                // Topic: Maths operations
                output += `Square: ${inputNumber * inputNumber}, Square root: ${Math.sqrt(inputNumber).toFixed(2)}`;
            } else if (inputNumber < 0) {
                output = `The number ${inputNumber} is negative. `;
                output += `Absolute value: ${Math.abs(inputNumber)}`;
            } else {
                output = "The number is zero.";
            }
            
            document.getElementById("numberOutput").textContent = output;
            addToHistory(`Number analysis: ${inputNumber}`, output);
        }
        
        function processString() {
            // Topic: Variables for string
            let inputString = document.getElementById("stringInput").value;
            let operation = document.getElementById("stringOperation").value;
            let output = "";
            
            // Topic: String Methods
            if (operation === "uppercase") {
                output = inputString.toUpperCase();
            } else if (operation === "lowercase") {
                output = inputString.toLowerCase();
            } else if (operation === "reverse") {
                output = inputString.split('').reverse().join('');
            } else if (operation === "length") {
                output = `The string length is ${inputString.length}`;
            } else {
                output = "Please select a valid operation";
            }
            
            document.getElementById("stringOutput").textContent = output;
            addToHistory(`String operation: ${operation} on "${inputString}"`, output);
        }
        
        function clearHistory() {
            // Topic: Arrays
            historyArray = [];
            document.getElementById("historyOutput").textContent = "No operations yet";
        }
        
        // Topic: functions
        // All the above functions demonstrate this topic
        
        // Additional examples of Math operations
        const sampleMathOperations = () => {
            let a = 10;
            let b = 5;
            
            // Topic: Maths operations
            let addition = a + b;
            let subtraction = a - b;
            let multiplication = a * b;
            let division = a / b;
            let modulus = a % b;
            let exponentiation = a ** b;
            
            console.log(`Math operations: ${a} + ${b} = ${addition}`);
            console.log(`Math operations: ${a} - ${b} = ${subtraction}`);
            console.log(`Math operations: ${a} * ${b} = ${multiplication}`);
            console.log(`Math operations: ${a} / ${b} = ${division}`);
            console.log(`Math operations: ${a} % ${b} = ${modulus}`);
            console.log(`Math operations: ${a} ** ${b} = ${exponentiation}`);
        };
        
        // Run sample math operations on load
        sampleMathOperations();