import { MCQQuestion } from '../types/mcq';
import { ANSWER_KEYS } from './answerKeys';

const RAW_UNIT_2: Array<Omit<MCQQuestion, 'correctAnswer' | 'explanation' | 'verified' | 'reviewNote'>> = [
  {
    "id": "U2-Q1",
    "unit": 2,
    "question": "Which of this keyword must be used to inherit a class?",
    "options": {
      "A": "Super",
      "B": "this",
      "C": "extent",
      "D": "extends"
    }
  },
  {
    "id": "U2-Q2",
    "unit": 2,
    "question": "Which of these is correct way of inheriting class A by class B?",
    "options": {
      "A": "class B + class A{}",
      "B": "class B inherits class A{}",
      "C": "class B extends A{}",
      "D": "class B extends class A{}"
    }
  },
  {
    "id": "U2-Q3",
    "unit": 2,
    "question": "What is Inheritance in Java programming?",
    "options": {
      "A": "It's a process where one class acquires the properties (fields) and behaviors (methods) of another class.",
      "B": "It's a process of creating a new class using the main() method.",
      "C": "It's a technique to create objects in Java.",
      "D": "It's a Java-specific term for importing packages."
    }
  },
  {
    "id": "U2-Q4",
    "unit": 2,
    "question": "Which type of relationship does inheritance represent?",
    "options": {
      "A": "“has-a”",
      "B": "“ is-a”",
      "C": "“uses-a”",
      "D": "“owns-a”"
    }
  },
  {
    "id": "U2-Q5",
    "unit": 2,
    "question": "What does the super keyword do?",
    "options": {
      "A": "It refers to the current object",
      "B": "It reference to the parent class",
      "C": "It calls a child class method",
      "D": "It is used to declare static variables"
    }
  },
  {
    "id": "U2-Q6",
    "unit": 2,
    "question": "Can the super keyword be used to call both methods and constructors?",
    "options": {
      "A": "Yes, it can call both methods and constructors",
      "B": "No, it can only call methods",
      "C": "No, it can only call constructors",
      "D": "It can call only static methods"
    }
  },
  {
    "id": "U2-Q7",
    "unit": 2,
    "question": "In multilevel inheritance, how many levels of inheritance can exist?",
    "options": {
      "A": "Two levels only",
      "B": "No limit",
      "C": "Three levels only",
      "D": "Four levels only"
    }
  },
  {
    "id": "U2-Q8",
    "unit": 2,
    "question": "Which of the following examples shows multilevel inheritance?",
    "options": {
      "A": "Class A extends Class B; Class B extends Class C",
      "B": "Class A extends Class B; Class C extends Class A",
      "C": "Class A implements Interface B; Class B extends Class C",
      "D": "Class A and Class B extend Class C"
    }
  },
  {
    "id": "U2-Q9",
    "unit": 2,
    "question": "If a class has a multilevel hierarchy, which constructor is called first?",
    "options": {
      "A": "Child class constructor",
      "B": "Parent class constructor",
      "C": "The topmost ancestor class constructor",
      "D": "No constructor is called"
    }
  },
  {
    "id": "U2-Q10",
    "unit": 2,
    "question": "What happens if you explicitly call super() in a constructor?",
    "options": {
      "A": "Calls the parent class constructor",
      "B": "Calls the static method",
      "C": "Throws a runtime exception",
      "D": "Skips the constructor"
    }
  },
  {
    "id": "U2-Q11",
    "unit": 2,
    "question": "Which of these methods cannot be overridden?",
    "options": {
      "A": "Static methods",
      "B": "Public methods",
      "C": "Protected methods",
      "D": "Instance methods"
    }
  },
  {
    "id": "U2-Q12",
    "unit": 2,
    "question": "What is an abstract class in Java?",
    "options": {
      "A": "A class that has at least one abstract method and cannot be instantiated",
      "B": "A class that has only private methods",
      "C": "A class that has no constructors",
      "D": "A class that has no methods"
    }
  },
  {
    "id": "U2-Q13",
    "unit": 2,
    "question": "Which of the following statements is true about abstract classes?",
    "options": {
      "A": "An abstract class can be instantiated",
      "B": "An abstract class can contain both abstract and concrete methods",
      "C": "All methods in an abstract class must be abstract",
      "D": "Abstract methods must be static"
    }
  },
  {
    "id": "U2-Q14",
    "unit": 2,
    "question": "What is true about final classes in Java?",
    "options": {
      "A": "They can have abstract methods.",
      "B": "They can be inherited.",
      "C": "They cannot be inherited.",
      "D": "They can be instantiated but not subclassed."
    }
  },
  {
    "id": "U2-Q15",
    "unit": 2,
    "question": "What will be the result if you declare a method as final in a superclass and try to override it in a subclass?",
    "options": {
      "A": "The subclass will compile successfully.",
      "B": "The subclass must implement a new method.",
      "C": "The subclass will cause a compile-time error",
      "D": "The method in the subclass will be ignored."
    }
  },
  {
    "id": "U2-Q16",
    "unit": 2,
    "question": "Which of the following can be used to call the superclass method from the subclass method?",
    "options": {
      "A": "this.method()",
      "B": "super.method()",
      "C": "method()",
      "D": "base.method()"
    }
  },
  {
    "id": "U2-Q17",
    "unit": 2,
    "question": "In Java, which keyword is used to create a class that cannot be subclassed?",
    "options": {
      "A": "final",
      "B": "abstract",
      "C": "static",
      "D": "private"
    }
  },
  {
    "id": "U2-Q18",
    "unit": 2,
    "question": "What does the super keyword refer to in Java?",
    "options": {
      "A": "The superclass of the current class.",
      "B": "The current class.",
      "C": "The instance of the current class.",
      "D": "A global variable."
    }
  },
  {
    "id": "U2-Q19",
    "unit": 2,
    "question": "In Java, which constructor is called first when creating an object of a subclass?",
    "options": {
      "A": "Subclass constructor.",
      "B": "Superclass constructor.",
      "C": "The constructor of the class with the main method.",
      "D": "Any constructor defined in the subclass."
    }
  },
  {
    "id": "U2-Q20",
    "unit": 2,
    "question": "Which of the following is not allowed in an abstract class?",
    "options": {
      "A": "Abstract methods",
      "B": "Concrete methods",
      "C": "Constructors",
      "D": "Static methods"
    }
  },
  {
    "id": "U2-Q21",
    "unit": 2,
    "question": "What is the effect of using the final keyword with a method?",
    "options": {
      "A": "a) The method can be inherited but not overridden",
      "B": "The method cannot be inherited or overridden",
      "C": "The method can be inherited and overridden",
      "D": "The method must be abstract"
    }
  },
  {
    "id": "U2-Q22",
    "unit": 2,
    "question": "In multilevel inheritance, a class can inherit from:",
    "options": {
      "A": "Multiple classes directly",
      "B": "Only one class, which in turn inherits from another class",
      "C": "Interfaces only",
      "D": "Both classes and interfaces simultaneously"
    }
  },
  {
    "id": "U2-Q23",
    "unit": 2,
    "question": "Can the super keyword be used to access a parent class's private fields?",
    "options": {
      "A": "Yes.",
      "B": "No"
    }
  },
  {
    "id": "U2-Q24",
    "unit": 2,
    "question": "Which keyword is used to refer to members of the immediate parent class?",
    "options": {
      "A": "this",
      "B": "super",
      "C": "parent",
      "D": "base"
    }
  },
  {
    "id": "U2-Q25",
    "unit": 2,
    "question": "Consider the following hierarchy:\nVehicle\n↓\nCar\n↓\nSwift\nWhat type of inheritance is represented?",
    "options": {
      "A": "Single inheritance",
      "B": "Multiple inheritance",
      "C": "Multilevel inheritance",
      "D": "Hierarchical inheritance"
    }
  },
  {
    "id": "U2-Q26",
    "unit": 2,
    "question": "Which concept allows a superclass reference to invoke an overridden method of the subclass at runtime?",
    "options": {
      "A": "Constructor overloading",
      "B": "Dynamic method dispatch",
      "C": "Static binding",
      "D": "Package creation"
    }
  },
  {
    "id": "U2-Q27",
    "unit": 2,
    "question": "What is the correct syntax for importing all classes from a package named com.example?",
    "options": {
      "A": "import com.example.*;",
      "B": "import all from com.example;",
      "C": "import com.example.all;",
      "D": "import com.example.classes;"
    }
  },
  {
    "id": "U2-Q28",
    "unit": 2,
    "question": "What is the correct way to define a package in a Java source file?",
    "options": {
      "A": "define package com.example.myapp;",
      "B": "package com.example.myapp;",
      "C": "import com.example.myapp.*;",
      "D": "package = com.example.myapp;"
    }
  },
  {
    "id": "U2-Q29",
    "unit": 2,
    "question": "If you want to use a class ArrayUtils from the package org.example.utils, what is the correct way to\nimport it in your Java file?",
    "options": {
      "A": "import org.example.utils.ArrayUtils;",
      "B": "include org.example.utils.ArrayUtils;",
      "C": "import utils.org.example.ArrayUtils;",
      "D": "import ArrayUtils.org.example.utils;"
    }
  },
  {
    "id": "U2-Q30",
    "unit": 2,
    "question": "What will happen if two classes with the same name are imported from different packages without\nusing fully qualified names?",
    "options": {
      "A": "The Java compiler will automatically choose\nthe first import",
      "B": "The program will compile successfully but may\ncause runtime errors",
      "C": "A compilation error will occur due to\nambiguity",
      "D": "The last imported class will be used"
    }
  }
];

export const UNIT_2_QUESTIONS: MCQQuestion[] = RAW_UNIT_2.map((q) => ({
  ...q,
  ...ANSWER_KEYS[q.id],
}));
