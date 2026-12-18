import { AnswerKeyEntry } from '../types/mcq';

/**
 * Separate authoritative answer key & explanations for all 150 MCQs (25CSE202).
 * Kept decoupled from raw question text so answer validation and audits remain clean.
 */
export const ANSWER_KEYS: Record<string, AnswerKeyEntry> = {
  // ======================== UNIT 1 ========================
  'U1-Q1': {
    correctAnswer: 'C',
    explanation: 'A class acts as a template or blueprint that defines fields (state) and methods (behavior) from which individual objects are created.',
    verified: true,
  },
  'U1-Q2': {
    correctAnswer: 'A',
    explanation: 'Instantiation is the process of creating an actual object (instance) from a class using the new keyword.',
    verified: true,
  },
  'U1-Q3': {
    correctAnswer: 'B',
    explanation: 'In Java, the new keyword dynamically allocates memory on the heap for a new object and invokes its constructor.',
    verified: true,
  },
  'U1-Q4': {
    correctAnswer: 'B',
    explanation: 'A reference variable does not store the object itself; it stores the memory reference (address) pointing to the object on the heap.',
    verified: true,
  },
  'U1-Q5': {
    correctAnswer: 'D',
    explanation: 'When two reference variables point to the same object in memory, modifying the object through one reference is visible through the other.',
    verified: true,
  },
  'U1-Q6': {
    correctAnswer: 'B',
    explanation: 'A method in Java is a named block of code inside a class that performs a specific task when called.',
    verified: true,
  },
  'U1-Q7': {
    correctAnswer: 'D',
    explanation: 'Methods can contain parameters, statements, and return values, but you cannot nest a main() function inside another method.',
    verified: true,
  },
  'U1-Q8': {
    correctAnswer: 'C',
    explanation: 'The void return type specifies that a method performs its task without returning any value to the caller.',
    verified: true,
  },
  'U1-Q9': {
    correctAnswer: 'B',
    explanation: 'A constructor is a special member with the same name as the class and no return type, used to initialize newly created objects.',
    verified: true,
  },
  'U1-Q10': {
    correctAnswer: 'A',
    explanation: 'A default (no-arg) constructor takes zero parameters and initializes fields with default values.',
    verified: true,
  },
  'U1-Q11': {
    correctAnswer: 'D',
    explanation: 'Inside an instance method or constructor, the this keyword refers to the current object on which the method or constructor was invoked.',
    verified: true,
  },
  'U1-Q12': {
    correctAnswer: 'A',
    explanation: 'Method overloading allows a class to have multiple methods with the same name as long as their parameter lists (number, type, or order) differ.',
    verified: true,
  },
  'U1-Q13': {
    correctAnswer: 'A',
    explanation: 'Overloading requires methods to share the same name (along with different parameter lists). Among the given options, having the same name is the required condition.',
    verified: false,
    reviewNote: 'In Java, method overloading requires BOTH the same method name AND different parameter lists. Option A alone is incomplete, though it is the closest valid condition among A–D.',
  },
  'U1-Q14': {
    correctAnswer: 'B',
    explanation: 'Private members are hidden from outside the class (encapsulation) and are accessed safely through public getter/setter methods.',
    verified: true,
  },
  'U1-Q15': {
    correctAnswer: 'B',
    explanation: 'Static (class) variables belong to the class and are shared by all instances, whereas each object gets its own copy of instance variables.',
    verified: true,
  },
  'U1-Q16': {
    correctAnswer: 'B',
    explanation: 'Java uses the final keyword to declare constants whose value cannot be reassigned once initialized (Java does not use const as an active keyword).',
    verified: true,
  },
  'U1-Q17': {
    correctAnswer: 'A',
    explanation: 'In inheritance, the child (subclass) inherits accessible fields and methods from the parent (superclass), whereas the parent does not inherit from the child.',
    verified: true,
  },
  'U1-Q18': {
    correctAnswer: 'C',
    explanation: 'A Java class can define multiple methods (and multiple overloaded constructors), can be instantiated (unless abstract), and is distinct from an interface.',
    verified: true,
  },
  'U1-Q19': {
    correctAnswer: 'C',
    explanation: 'The new keyword (lowercase in Java syntax) is used to create an object of a class.',
    verified: true,
  },
  'U1-Q20': {
    correctAnswer: 'B',
    explanation: 'Car car = new Car(); declares a Car reference variable and instantiates a new Car object using the new keyword.',
    verified: true,
  },
  'U1-Q21': {
    correctAnswer: 'A',
    explanation: 'In Java, all methods must be declared inside a class (or interface/enum); standalone global functions do not exist.',
    verified: true,
  },
  'U1-Q22': {
    correctAnswer: 'B',
    explanation: 'this(50) invokes another constructor in the same class that accepts an int argument (constructor chaining). Option D has invalid syntax with parameter types.',
    verified: true,
  },
  'U1-Q23': {
    correctAnswer: 'B',
    explanation: 'If no constructor is explicitly written, the Java compiler automatically supplies a public/package-private no-argument default constructor.',
    verified: true,
  },
  'U1-Q24': {
    correctAnswer: 'B',
    explanation: 'this.name refers to the instance variable of the current object, distinguishing it from the constructor parameter name.',
    verified: true,
  },
  'U1-Q25': {
    correctAnswer: 'B',
    explanation: 'Constructor overloading means defining multiple constructors in the same class with different parameter lists.',
    verified: true,
  },
  'U1-Q26': {
    correctAnswer: 'C',
    explanation: 'Because the method receives a copy of the object reference pointing to the same heap object, mutating the object inside the method modifies the original object.',
    verified: true,
  },
  'U1-Q27': {
    correctAnswer: 'C',
    explanation: 'Methods with an object return type return a reference to the object on the heap, not a deep copy of it.',
    verified: true,
  },
  'U1-Q28': {
    correctAnswer: 'D',
    explanation: 'method(new MyClass()); passes a newly created MyClass object instance as an argument. Option A is a declaration/invalid call, B passes an int, and C passes a String.',
    verified: true,
  },
  'U1-Q29': {
    correctAnswer: 'B',
    explanation: 'Java is strictly pass-by-value. Even for objects, the reference is passed by value, so reassigning the parameter inside the method does not change the caller’s reference.',
    verified: true,
  },
  'U1-Q30': {
    correctAnswer: 'D',
    explanation: 'If a returned object is not stored in any reachable variable, there are no references to it, making it eligible for automatic garbage collection.',
    verified: true,
  },

  // ======================== UNIT 2 ========================
  'U2-Q1': {
    correctAnswer: 'D',
    explanation: 'Java uses the extends keyword for a class to inherit from another class.',
    verified: true,
  },
  'U2-Q2': {
    correctAnswer: 'C',
    explanation: 'The correct syntax for class B to inherit class A is class B extends A {}. You do not repeat the class keyword before A.',
    verified: true,
  },
  'U2-Q3': {
    correctAnswer: 'A',
    explanation: 'Inheritance is an OOP mechanism where a subclass acquires the fields and methods of a superclass, promoting code reuse.',
    verified: true,
  },
  'U2-Q4': {
    correctAnswer: 'B',
    explanation: 'Inheritance models an "is-a" relationship (e.g., a Dog is-a Animal), whereas composition models a "has-a" relationship.',
    verified: true,
  },
  'U2-Q5': {
    correctAnswer: 'B',
    explanation: 'The super keyword refers to the immediate parent (super) class, allowing access to its members and constructors.',
    verified: true,
  },
  'U2-Q6': {
    correctAnswer: 'A',
    explanation: 'super.methodName() invokes a superclass method, while super(...) invokes a superclass constructor.',
    verified: true,
  },
  'U2-Q7': {
    correctAnswer: 'B',
    explanation: 'Java does not impose a fixed limit on the depth of multilevel inheritance chains.',
    verified: true,
  },
  'U2-Q8': {
    correctAnswer: 'A',
    explanation: 'Class A extends Class B and Class B extends Class C forms a 3-level chain (C -> B -> A), which is multilevel inheritance.',
    verified: false,
    reviewNote: 'Both Option A (C -> B -> A) and Option B (B -> A -> C) technically describe a 3-class linear multilevel inheritance chain; Option A is selected as the primary pattern.',
  },
  'U2-Q9': {
    correctAnswer: 'C',
    explanation: 'Constructor chaining in Java always executes top-down: the topmost ancestor class constructor runs first, down to the child class.',
    verified: true,
  },
  'U2-Q10': {
    correctAnswer: 'A',
    explanation: 'Calling super() as the first statement in a subclass constructor explicitly invokes the parent class constructor.',
    verified: true,
  },
  'U2-Q11': {
    correctAnswer: 'A',
    explanation: 'Static methods belong to the class rather than an instance and are resolved at compile time (method hiding), so they cannot be overridden.',
    verified: true,
  },
  'U2-Q12': {
    correctAnswer: 'A',
    explanation: 'An abstract class is declared with the abstract keyword, cannot be instantiated directly, and typically defines abstract methods for subclasses to implement.',
    verified: true,
  },
  'U2-Q13': {
    correctAnswer: 'B',
    explanation: 'An abstract class can contain both abstract methods (without a body) and concrete methods (with an implementation).',
    verified: true,
  },
  'U2-Q14': {
    correctAnswer: 'C',
    explanation: 'A final class cannot be subclassed (inherited). Note that a final class can still be instantiated.',
    verified: false,
    reviewNote: 'Both Option C ("They cannot be inherited") and Option D ("They can be instantiated but not subclassed") are factually true in Java; Option C is the direct textbook definition.',
  },
  'U2-Q15': {
    correctAnswer: 'C',
    explanation: 'Declaring a method as final prevents subclasses from overriding it; attempting to override it produces a compile-time error.',
    verified: true,
  },
  'U2-Q16': {
    correctAnswer: 'B',
    explanation: 'super.method() explicitly invokes the superclass version of an overridden method from within the subclass.',
    verified: true,
  },
  'U2-Q17': {
    correctAnswer: 'A',
    explanation: 'The final keyword on a class declaration prevents any other class from extending it.',
    verified: true,
  },
  'U2-Q18': {
    correctAnswer: 'A',
    explanation: 'super refers to the immediate superclass of the current class.',
    verified: true,
  },
  'U2-Q19': {
    correctAnswer: 'B',
    explanation: 'When creating a subclass object, the superclass constructor is always executed before the subclass constructor body.',
    verified: true,
  },
  'U2-Q20': {
    correctAnswer: 'A',
    explanation: 'In Java, an abstract class is actually allowed to have abstract methods, concrete methods, constructors, and static methods. None of these four options is disallowed.',
    verified: false,
    reviewNote: 'Source question error: In Java, abstract classes support ALL four listed members (abstract methods, concrete methods, constructors, and static methods). Flagged for manual verification.',
  },
  'U2-Q21': {
    correctAnswer: 'A',
    explanation: 'A final method is inherited by subclasses so they can call it, but they are not allowed to override it.',
    verified: true,
  },
  'U2-Q22': {
    correctAnswer: 'B',
    explanation: 'In multilevel inheritance, a class extends one parent class, which itself extends another class (forming a chain).',
    verified: true,
  },
  'U2-Q23': {
    correctAnswer: 'B',
    explanation: 'No. Private fields of a parent class are not directly accessible in a subclass, even via super; they require protected/public getters or setters.',
    verified: false,
    reviewNote: 'Source document only contains options A ("Yes.") and B ("No"); options C and D are blank/missing in OOP MCQ Unit 2.docx.',
  },
  'U2-Q24': {
    correctAnswer: 'B',
    explanation: 'The super keyword is used to refer to fields, methods, and constructors of the immediate parent class.',
    verified: true,
  },
  'U2-Q25': {
    correctAnswer: 'C',
    explanation: 'Vehicle -> Car -> Swift is a chain of single inheritances across multiple levels, which is multilevel inheritance.',
    verified: true,
  },
  'U2-Q26': {
    correctAnswer: 'B',
    explanation: 'Dynamic method dispatch (runtime polymorphism) resolves which overridden method to call at runtime based on the actual object type.',
    verified: true,
  },
  'U2-Q27': {
    correctAnswer: 'A',
    explanation: 'import com.example.*; uses the wildcard * to import all public classes and interfaces from the com.example package.',
    verified: true,
  },
  'U2-Q28': {
    correctAnswer: 'B',
    explanation: 'A Java source file declares its package at the top using package com.example.myapp;.',
    verified: true,
  },
  'U2-Q29': {
    correctAnswer: 'A',
    explanation: 'import org.example.utils.ArrayUtils; imports the specific ArrayUtils class from the org.example.utils package.',
    verified: true,
  },
  'U2-Q30': {
    correctAnswer: 'C',
    explanation: 'If two imported packages contain a class with the same simple name and you reference it without a fully qualified name, the compiler reports an ambiguity error.',
    verified: true,
  },

  // ======================== UNIT 3 ========================
  'U3-Q1': {
    correctAnswer: 'B',
    explanation: 'Exception handling catches runtime errors gracefully so the program can recover or exit cleanly instead of crashing.',
    verified: true,
  },
  'U3-Q2': {
    correctAnswer: 'B',
    explanation: 'java.lang.Throwable is the root superclass of all errors and exceptions in Java (both Exception and Error extend Throwable).',
    verified: true,
  },
  'U3-Q3': {
    correctAnswer: 'C',
    explanation: 'The try keyword defines a block of code to be monitored for exceptions.',
    verified: true,
  },
  'U3-Q4': {
    correctAnswer: 'A',
    explanation: 'If an exception is never caught, it propagates to the JVM default handler, which prints the stack trace and terminates the program abruptly.',
    verified: true,
  },
  'U3-Q5': {
    correctAnswer: 'A',
    explanation: 'Integer division by zero in Java throws java.lang.ArithmeticException.',
    verified: true,
  },
  'U3-Q6': {
    correctAnswer: 'B',
    explanation: 'The finally block is optional and is guaranteed to execute whether an exception is thrown or not (unless the JVM exits).',
    verified: true,
  },
  'U3-Q7': {
    correctAnswer: 'A',
    explanation: 'Multiple catch blocks after a single try block allow handling different exception types separately.',
    verified: true,
  },
  'U3-Q8': {
    correctAnswer: 'C',
    explanation: 'The catch block immediately follows try (or another catch) and handles exceptions thrown inside the try block.',
    verified: true,
  },
  'U3-Q9': {
    correctAnswer: 'B',
    explanation: 'IOException is a checked exception (checked at compile time), whereas NullPointerException, ArithmeticException, and ArrayIndexOutOfBoundsException are unchecked (RuntimeException subclasses).',
    verified: true,
  },
  'U3-Q10': {
    correctAnswer: 'B',
    explanation: 'The throw keyword is used inside a method to explicitly throw an exception object.',
    verified: true,
  },
  'U3-Q11': {
    correctAnswer: 'B',
    explanation: 'Throwable.getMessage() returns the detailed message string associated with the exception.',
    verified: true,
  },
  'U3-Q12': {
    correctAnswer: 'C',
    explanation: 'A catch block can catch both checked exceptions (like IOException) and unchecked exceptions (like RuntimeException).',
    verified: true,
  },
  'U3-Q13': {
    correctAnswer: 'B',
    explanation: 'The finally block is traditionally used to close resources such as file streams and database connections because it runs regardless of exceptions.',
    verified: true,
  },
  'U3-Q14': {
    correctAnswer: 'D',
    explanation: 'If a finally block throws an exception, it suppresses/overrides any exception that was thrown earlier in the try or catch block.',
    verified: true,
  },
  'U3-Q15': {
    correctAnswer: 'C',
    explanation: 'An exception that is not handled by any catch block becomes an uncaught exception and propagates up the call stack.',
    verified: true,
  },
  'U3-Q16': {
    correctAnswer: 'A',
    explanation: 'Thread priority in Java is represented as an integer from 1 (MIN_PRIORITY) to 10 (MAX_PRIORITY), with default 5 (NORM_PRIORITY).',
    verified: true,
  },
  'U3-Q17': {
    correctAnswer: 'A',
    explanation: 'A thread is a lightweight unit of execution (sub-process) that runs concurrently within a Java program.',
    verified: true,
  },
  'U3-Q18': {
    correctAnswer: 'D',
    explanation: 'java.lang.Runnable is the functional interface (with a single run() method) implemented to define a thread’s task.',
    verified: true,
  },
  'U3-Q19': {
    correctAnswer: 'A',
    explanation: 'java.lang.Thread is the class extended or instantiated to create and control threads in Java.',
    verified: true,
  },
  'U3-Q20': {
    correctAnswer: 'A',
    explanation: 'The synchronized keyword ensures that only one thread at a time can execute a synchronized method or block on a given monitor lock.',
    verified: true,
  },
  'U3-Q21': {
    correctAnswer: 'B',
    explanation: 'Calling t.join() causes the current thread to pause and wait until thread t finishes executing.',
    verified: true,
  },
  'U3-Q22': {
    correctAnswer: 'A',
    explanation: 'start() allocates a new call stack and schedules the thread to run, internally invoking run() on the new thread.',
    verified: true,
  },
  'U3-Q23': {
    correctAnswer: 'B',
    explanation: 'Java does not hardcode a fixed thread limit; the maximum number of threads depends on available system memory and OS resources.',
    verified: true,
  },
  'U3-Q24': {
    correctAnswer: 'A',
    explanation: 'Multithreading improves performance and responsiveness by executing multiple tasks concurrently and utilizing CPU cores effectively.',
    verified: true,
  },
  'U3-Q25': {
    correctAnswer: 'B',
    explanation: 'Thread.sleep(ms) pauses the currently executing thread for the specified number of milliseconds.',
    verified: true,
  },
  'U3-Q26': {
    correctAnswer: 'B',
    explanation: 'The main thread is created automatically by the JVM when a program starts and executes the main() method.',
    verified: true,
  },
  'U3-Q27': {
    correctAnswer: 'C',
    explanation: 'isAlive() returns true if the thread has been started and has not yet terminated (i.e., is still alive/running).',
    verified: true,
  },
  'U3-Q28': {
    correctAnswer: 'B',
    explanation: 'Every thread starts with a default priority of 5 (Thread.NORM_PRIORITY), unless inherited from a parent thread with a different priority.',
    verified: true,
  },
  'U3-Q29': {
    correctAnswer: 'D',
    explanation: 'The join() method waits for the target thread to complete its execution before continuing.',
    verified: true,
  },
  'U3-Q30': {
    correctAnswer: 'B',
    explanation: '10 / 0 throws ArithmeticException, which is caught by the catch block, printing "Exception Error".',
    verified: true,
  },

  // ======================== UNIT 4 ========================
  'U4-Q1': {
    correctAnswer: 'B',
    explanation: 'File.createNewFile() atomically creates a new, empty file if it does not already exist and returns a boolean.',
    verified: true,
  },
  'U4-Q2': {
    correctAnswer: 'B',
    explanation: 'File.exists() returns true if the file or directory denoted by the abstract pathname exists.',
    verified: true,
  },
  'U4-Q3': {
    correctAnswer: 'C',
    explanation: 'The delete() method of java.io.File deletes the file or empty directory.',
    verified: true,
  },
  'U4-Q4': {
    correctAnswer: 'C',
    explanation: 'File.length() returns the size of the file in bytes (as a long).',
    verified: true,
  },
  'U4-Q5': {
    correctAnswer: 'A',
    explanation: 'listFiles() returns an array of File objects representing the files and directories inside a directory.',
    verified: true,
  },
  'U4-Q6': {
    correctAnswer: 'B',
    explanation: 'File.renameTo(File dest) returns a boolean indicating whether the rename succeeded.',
    verified: true,
  },
  'U4-Q7': {
    correctAnswer: 'C',
    explanation: 'FileReader is a character stream class designed specifically for reading text files.',
    verified: true,
  },
  'U4-Q8': {
    correctAnswer: 'A',
    explanation: 'mkdir() creates the directory named by the File object (assuming parent directories exist).',
    verified: true,
  },
  'U4-Q9': {
    correctAnswer: 'B',
    explanation: 'isDirectory() returns true if the File object points to an existing directory.',
    verified: true,
  },
  'U4-Q10': {
    correctAnswer: 'A',
    explanation: 'File.createTempFile(prefix, suffix) is a static method that creates an empty temporary file in the default temp directory.',
    verified: true,
  },
  'U4-Q11': {
    correctAnswer: 'B',
    explanation: 'Autoboxing is the automatic conversion the Java compiler makes between primitive types (e.g., int) and their corresponding wrapper classes (e.g., Integer).',
    verified: true,
  },
  'U4-Q12': {
    correctAnswer: 'B',
    explanation: 'ArrayList implements the List interface and supports indexed access via get(index) and set(index, element).',
    verified: true,
  },
  'U4-Q13': {
    correctAnswer: 'D',
    explanation: 'None of the provided options (ArrayList, LinkedList, LinkedList, List) disallow duplicates—all List implementations allow duplicates. In Java, Set / HashSet is the collection that does not allow duplicates.',
    verified: false,
    reviewNote: 'Source document defect: Options in OOP MCQ Unit 4.docx are ArrayList, LinkedList, LinkedList, List (Set/HashSet is missing and LinkedList is duplicated). Flagged for manual verification.',
  },
  'U4-Q14': {
    correctAnswer: 'B',
    explanation: 'File.getName() returns the name of the file or directory (the last segment of the pathname).',
    verified: true,
  },
  'U4-Q15': {
    correctAnswer: 'C',
    explanation: 'FileWriter is a convenience class for writing character streams (text) to a file.',
    verified: true,
  },
  'U4-Q16': {
    correctAnswer: 'B',
    explanation: 'File.isDirectory() checks whether the path represents a directory and returns a boolean.',
    verified: true,
  },
  'U4-Q17': {
    correctAnswer: 'C',
    explanation: 'BufferedReader provides the readLine() method, which reads text efficiently one line at a time.',
    verified: true,
  },
  'U4-Q18': {
    correctAnswer: 'D',
    explanation: 'The File class belongs to the java.io package.',
    verified: true,
  },
  'U4-Q19': {
    correctAnswer: 'B',
    explanation: 'The Java Collections Framework classes and interfaces (List, Set, Map, ArrayList, HashMap, etc.) are in java.util.',
    verified: true,
  },
  'U4-Q20': {
    correctAnswer: 'C',
    explanation: 'HashSet implements the Set interface (a subinterface of Collection) and stores unique elements using a hash table.',
    verified: true,
  },
  'U4-Q21': {
    correctAnswer: 'D',
    explanation: 'Unlike Set implementations, Java ArrayList allows duplicate elements and maintains insertion order.',
    verified: true,
  },
  'U4-Q22': {
    correctAnswer: 'A',
    explanation: 'ArrayLists are resizable (dynamic) arrays that grow or shrink automatically as elements are added or removed.',
    verified: true,
  },
  'U4-Q23': {
    correctAnswer: 'B',
    explanation: 'ArrayList extends AbstractList and implements the List interface (whereas LinkedList extends AbstractSequentialList).',
    verified: true,
  },
  'U4-Q24': {
    correctAnswer: 'C',
    explanation: 'Iterator is an interface in java.util used to traverse elements of a collection one by one.',
    verified: true,
  },
  'U4-Q25': {
    correctAnswer: 'D',
    explanation: 'A standard Iterator only supports forward traversal using hasNext() and next() (unlike ListIterator, which is bidirectional).',
    verified: true,
  },
  'U4-Q26': {
    correctAnswer: 'A',
    explanation: 'Manipulation (inserting or deleting elements in the middle) in ArrayList is slower than in LinkedList because ArrayList must shift subsequent elements in its backing array.',
    verified: true,
  },
  'U4-Q27': {
    correctAnswer: 'B',
    explanation: 'LinkedList internally uses a doubly linked list data structure to store its elements.',
    verified: true,
  },
  'U4-Q28': {
    correctAnswer: 'C',
    explanation: 'In Java’s legacy collection hierarchy, java.util.Stack extends java.util.Vector.',
    verified: true,
  },
  'U4-Q29': {
    correctAnswer: 'C',
    explanation: 'Double (along with Byte, Short, Integer, Long, Float) extends java.lang.Number and is a numeric wrapper class.',
    verified: true,
  },
  'U4-Q30': {
    correctAnswer: 'B',
    explanation: "Character c = 'A'; automatically boxes the primitive char literal 'A' into a Character wrapper object.",
    verified: true,
  },

  // ======================== UNIT 5 ========================
  'U5-Q1': {
    correctAnswer: 'B',
    explanation: 'JavaFX is a Java library and platform used for building rich desktop/GUI (Graphical User Interface) applications.',
    verified: true,
  },
  'U5-Q2': {
    correctAnswer: 'B',
    explanation: 'Per JavaFX architecture, start(Stage primaryStage) is the main entry point method for all JavaFX applications (invoked after launch() in main).',
    verified: true,
  },
  'U5-Q3': {
    correctAnswer: 'B',
    explanation: 'A JavaFX application class must extend javafx.application.Application.',
    verified: true,
  },
  'U5-Q4': {
    correctAnswer: 'C',
    explanation: 'In JavaFX, a Stage represents the top-level window container.',
    verified: true,
  },
  'U5-Q5': {
    correctAnswer: 'A',
    explanation: 'A Scene holds the scene graph of UI controls/nodes and is set inside a Stage via stage.setScene(scene).',
    verified: true,
  },
  'U5-Q6': {
    correctAnswer: 'B',
    explanation: 'javafx.scene.control.Label is the standard UI control used to display a text label.',
    verified: true,
  },
  'U5-Q7': {
    correctAnswer: 'C',
    explanation: 'EventHandler<T extends Event> defines a single abstract method: void handle(T event).',
    verified: true,
  },
  'U5-Q8': {
    correctAnswer: 'A',
    explanation: 'The Button class creates a clickable push button control in JavaFX.',
    verified: true,
  },
  'U5-Q9': {
    correctAnswer: 'B',
    explanation: 'VBox (Vertical Box) arranges its child nodes in a single vertical column.',
    verified: true,
  },
  'U5-Q10': {
    correctAnswer: 'B',
    explanation: 'Label displays non-editable text, whereas TextField and TextArea accept editable user input.',
    verified: true,
  },
  'U5-Q11': {
    correctAnswer: 'A',
    explanation: 'stage.show() makes the JavaFX Stage window visible on screen.',
    verified: true,
  },
  'U5-Q12': {
    correctAnswer: 'B',
    explanation: 'button.setOnAction(...) registers an EventHandler<ActionEvent> to respond when the button is clicked.',
    verified: true,
  },
  'U5-Q13': {
    correctAnswer: 'A',
    explanation: 'JavaFX uses EventHandler<ActionEvent> for action events (ActionListener is from AWT/Swing).',
    verified: true,
  },
  'U5-Q14': {
    correctAnswer: 'B',
    explanation: 'KeyEvent is fired when keyboard input occurs (key pressed, released, or typed).',
    verified: true,
  },
  'U5-Q15': {
    correctAnswer: 'A',
    explanation: 'setOnKeyPressed() registers an event handler for key press events on a node or scene.',
    verified: true,
  },
  'U5-Q16': {
    correctAnswer: 'B',
    explanation: 'setOnMouseClicked() registers an event handler invoked when a mouse button is clicked on a node.',
    verified: true,
  },
  'U5-Q17': {
    correctAnswer: 'B',
    explanation: 'ComboBox provides a drop-down list allowing the user to select one item from a list of options.',
    verified: true,
  },
  'U5-Q18': {
    correctAnswer: 'A',
    explanation: 'CheckBox represents a binary (or indeterminate) option that a user can check/select or uncheck/deselect.',
    verified: true,
  },
  'U5-Q19': {
    correctAnswer: 'C',
    explanation: 'javafx.scene.control.Alert is used to display standard dialog boxes (information, warning, error, confirmation).',
    verified: true,
  },
  'U5-Q20': {
    correctAnswer: 'B',
    explanation: 'A JavaFX app extends Application, overrides start(Stage), configures the Stage, and attaches a Scene to it.',
    verified: true,
  },
  'U5-Q21': {
    correctAnswer: 'B',
    explanation: 'Alert.AlertType.WARNING displays a warning dialog icon and styling.',
    verified: true,
  },
  'U5-Q22': {
    correctAnswer: 'B',
    explanation: 'AlertType is a nested enum inside Alert, so an information alert is created with new Alert(Alert.AlertType.INFORMATION).',
    verified: true,
  },
  'U5-Q23': {
    correctAnswer: 'A',
    explanation: 'Pane (and its subclasses like VBox, HBox, GridPane) is a layout container that holds other UI controls/nodes.',
    verified: true,
  },
  'U5-Q24': {
    correctAnswer: 'A',
    explanation: 'Label is a UI control used to display text output to the user.',
    verified: true,
  },
  'U5-Q25': {
    correctAnswer: 'C',
    explanation: 'TextField accepts a single line of editable text input, whereas TextArea supports multiple lines.',
    verified: true,
  },
  'U5-Q26': {
    correctAnswer: 'B',
    explanation: 'HBox (Horizontal Box) arranges child nodes in a single horizontal row.',
    verified: true,
  },
  'U5-Q27': {
    correctAnswer: 'C',
    explanation: 'VBox (Vertical Box) arranges child nodes in a single vertical column.',
    verified: true,
  },
  'U5-Q28': {
    correctAnswer: 'C',
    explanation: 'The show() method on a Stage displays the window.',
    verified: true,
  },
  'U5-Q29': {
    correctAnswer: 'C',
    explanation: 'Alert is the built-in JavaFX class for showing pop-up dialog messages.',
    verified: true,
  },
  'U5-Q30': {
    correctAnswer: 'C',
    explanation: 'button.setText("...") sets the text displayed on a JavaFX Button.',
    verified: true,
  },
};
