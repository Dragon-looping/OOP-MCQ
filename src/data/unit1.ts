import { MCQQuestion } from '../types/mcq';
import { ANSWER_KEYS } from './answerKeys';

const RAW_UNIT_1: Array<Omit<MCQQuestion, 'correctAnswer' | 'explanation' | 'verified' | 'reviewNote'>> = [
  {
    "id": "U1-Q1",
    "unit": 1,
    "question": "A class is a blueprint for creating",
    "options": {
      "A": "Functions",
      "B": "Variables",
      "C": "Objects",
      "D": "Data types"
    }
  },
  {
    "id": "U1-Q2",
    "unit": 1,
    "question": "The process of creating a new instance of a class is called",
    "options": {
      "A": "Instantiation",
      "B": "Encapsulation",
      "C": "Polymorphism",
      "D": "Inheritance"
    }
  },
  {
    "id": "U1-Q3",
    "unit": 1,
    "question": "The new keyword is used to",
    "options": {
      "A": "Create a new class",
      "B": "Allocate memory for an object",
      "C": "Call a method",
      "D": "Declare a variable"
    }
  },
  {
    "id": "U1-Q4",
    "unit": 1,
    "question": "A reference variable holds",
    "options": {
      "A": "The value of an object",
      "B": "The memory address of an object",
      "C": "The name of a class",
      "D": "The type of an object"
    }
  },
  {
    "id": "U1-Q5",
    "unit": 1,
    "question": "When two reference variables point to the same object",
    "options": {
      "A": "The objects will become independent",
      "B": "The reference variables will become equal",
      "C": "An error will occur",
      "D": "Any changes made to one object will affect\nthe other"
    }
  },
  {
    "id": "U1-Q6",
    "unit": 1,
    "question": "A method is",
    "options": {
      "A": "A variable within a class",
      "B": "A block of code that performs a specific\ntask",
      "C": "A data type",
      "D": "A keyword"
    }
  },
  {
    "id": "U1-Q7",
    "unit": 1,
    "question": "Methods cannot have:",
    "options": {
      "A": "Parameters",
      "B": "Return values",
      "C": "Statements",
      "D": "Main function"
    }
  },
  {
    "id": "U1-Q8",
    "unit": 1,
    "question": "The void keyword indicates that a method",
    "options": {
      "A": "Returns a value",
      "B": "Is private",
      "C": "Does not return a value",
      "D": "Is public"
    }
  },
  {
    "id": "U1-Q9",
    "unit": 1,
    "question": "A constructor is",
    "options": {
      "A": "A keyword in the Java language",
      "B": "A special method that initializes an object",
      "C": "A data type",
      "D": "A method that returns a value"
    }
  },
  {
    "id": "U1-Q10",
    "unit": 1,
    "question": "A default constructor has",
    "options": {
      "A": "No parameters",
      "B": "One parameter",
      "C": "Multiple parameters",
      "D": "A return type"
    }
  },
  {
    "id": "U1-Q11",
    "unit": 1,
    "question": "this Keyword refers to",
    "options": {
      "A": "The class itself",
      "B": "A method",
      "C": "A variable",
      "D": "The current object"
    }
  },
  {
    "id": "U1-Q12",
    "unit": 1,
    "question": "Method overloading is",
    "options": {
      "A": "Having multiple methods with the same\nname but different parameters",
      "B": "Having multiple methods with the same name\nbut different return types",
      "C": "Having multiple methods with the same name and parameters",
      "D": "Having multiple methods with different names but the same parameters"
    }
  },
  {
    "id": "U1-Q13",
    "unit": 1,
    "question": "Method overloading will happen if",
    "options": {
      "A": "Functions have the same name",
      "B": "Functions have same number of arguments",
      "C": "Functions return an integer",
      "D": "Functions return an object"
    }
  },
  {
    "id": "U1-Q14",
    "unit": 1,
    "question": "How can you access private members of a class from outside the class?",
    "options": {
      "A": "Directly",
      "B": "Using public methods",
      "C": "Using private methods",
      "D": "It's not possible"
    }
  },
  {
    "id": "U1-Q15",
    "unit": 1,
    "question": "What is the difference between instance variables and static variables?",
    "options": {
      "A": "Instance variables are shared among all objects of a class, while static variables are\nunique to each object.",
      "B": "Static variables are shared among all objects of a class, while instance variables are unique to\neach object.",
      "C": "Both instance and static variables are shared among all objects of a class.",
      "D": "Both instance and static variables are unique to each object."
    }
  },
  {
    "id": "U1-Q16",
    "unit": 1,
    "question": "What is the keyword used to create a constant in Java?",
    "options": {
      "A": "Const",
      "B": "final",
      "C": "Static",
      "D": "public"
    }
  },
  {
    "id": "U1-Q17",
    "unit": 1,
    "question": "What is the relationship between a parent class and a child class in inheritance?",
    "options": {
      "A": "The child class inherits all members of the\nparent class.",
      "B": "The parent class inherits all members of the\nchild class.",
      "C": "There is no relationship between them.",
      "D": "The parent class can access private members\nof the child class."
    }
  },
  {
    "id": "U1-Q18",
    "unit": 1,
    "question": "Which of the following is true about a class in Java?",
    "options": {
      "A": "A class can have only one constructor",
      "B": "A class cannot be instantiated",
      "C": "A class can have multiple methods",
      "D": "A class is a type of interface"
    }
  },
  {
    "id": "U1-Q19",
    "unit": 1,
    "question": "To create an object of a class in Java, which keyword is used?",
    "options": {
      "A": "Create",
      "B": "object",
      "C": "New",
      "D": "class"
    }
  },
  {
    "id": "U1-Q20",
    "unit": 1,
    "question": "Which of the following is the correct way to declare an object of a class named Car?",
    "options": {
      "A": "Car car = Car();",
      "B": "Car car = new Car();",
      "C": "Car car = create Car();",
      "D": "Car car = new Object();"
    }
  },
  {
    "id": "U1-Q21",
    "unit": 1,
    "question": "Which of the following is true about methods in Java?",
    "options": {
      "A": "Methods can only be declared inside a\nclass",
      "B": "Methods cannot return a value",
      "C": "Methods are used to define classes",
      "D": "Methods must always be static"
    }
  },
  {
    "id": "U1-Q22",
    "unit": 1,
    "question": "Which of the following is a valid use of this keyword?",
    "options": {
      "A": "this.className",
      "B": "this(50)",
      "C": "this.staticMethod()",
      "D": "this(int a, int b)"
    }
  },
  {
    "id": "U1-Q23",
    "unit": 1,
    "question": "What happens if a class does not define a constructor?",
    "options": {
      "A": "The class cannot be instantiated",
      "B": "A default constructor is provided by the\ncompiler",
      "C": "The class will cause a compilation error",
      "D": "The class will not have any methods"
    }
  },
  {
    "id": "U1-Q24",
    "unit": 1,
    "question": "Consider the following Java code:\nclass Student {\nString name;\nStudent(String name) {\nthis.name = name;\n}\n}\nWhat is the purpose of this.name = name; ?",
    "options": {
      "A": "Assigns the class name to the variable",
      "B": "Assigns the parameter value to the instance variable",
      "C": "Creates a new object",
      "D": "Calls another constructor"
    }
  },
  {
    "id": "U1-Q25",
    "unit": 1,
    "question": "Which of the following correctly demonstrates constructor overloading in Java?",
    "options": {
      "A": "Defining two constructors with the same name and same parameter list",
      "B": "Defining multiple constructors with different parameter lists",
      "C": "Defining multiple methods with different names",
      "D": "Defining a constructor with a return type"
    }
  },
  {
    "id": "U1-Q26",
    "unit": 1,
    "question": "What is the result of modifying an object inside a method when it is passed as an argument?",
    "options": {
      "A": "A new object is created and modified.",
      "B": "The method throws an exception.",
      "C": "The original object is modified.",
      "D": "The object cannot be modified."
    }
  },
  {
    "id": "U1-Q27",
    "unit": 1,
    "question": "What is the result of calling a method that returns an object?",
    "options": {
      "A": "The method returns a copy of the object.",
      "B": "The method returns the class of the object.",
      "C": "The method returns a reference to the\nobject.",
      "D": "The method returns the name of the object."
    }
  },
  {
    "id": "U1-Q28",
    "unit": 1,
    "question": "Which of the following is a correct way to pass an object as an argument to a method?",
    "options": {
      "A": "method(MyClass obj);",
      "B": "method(int obj);",
      "C": "method(\"obj\");",
      "D": "method(new MyClass());"
    }
  },
  {
    "id": "U1-Q29",
    "unit": 1,
    "question": "When passing an object as an argument to a method, is it possible to modify the object's reference\nwithin the method?",
    "options": {
      "A": "Yes, it is possible.",
      "B": "No, it is not possible.",
      "C": "It depends on the method's implementation.",
      "D": "It depends on the object's data type."
    }
  },
  {
    "id": "U1-Q30",
    "unit": 1,
    "question": "When a method returns an object, what happens if the object is not assigned to a variable?",
    "options": {
      "A": "The object continues to exist until the end of\nthe program.",
      "B": "The object is assigned to a default variable.",
      "C": "The code will throw an error.",
      "D": "The object is automatically garbage\ncollected."
    }
  }
];

export const UNIT_1_QUESTIONS: MCQQuestion[] = RAW_UNIT_1.map((q) => ({
  ...q,
  ...ANSWER_KEYS[q.id],
}));
