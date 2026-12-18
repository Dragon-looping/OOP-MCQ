import { MCQQuestion } from '../types/mcq';
import { ANSWER_KEYS } from './answerKeys';

const RAW_UNIT_3: Array<Omit<MCQQuestion, 'correctAnswer' | 'explanation' | 'verified' | 'reviewNote'>> = [
  {
    "id": "U3-Q1",
    "unit": 3,
    "question": "What is the primary purpose of exception handling in Java?",
    "options": {
      "A": "To catch syntax errors in the code",
      "B": "To provide a mechanism to handle runtime errors and continue program\nexecution",
      "C": "To terminate a program immediately upon\nencountering an error",
      "D": "To enhance code readability"
    }
  },
  {
    "id": "U3-Q2",
    "unit": 3,
    "question": "Which of the following classes is the superclass of all exceptions in Java?",
    "options": {
      "A": "Error",
      "B": "Throwable",
      "C": "Exception",
      "D": "RuntimeException"
    }
  },
  {
    "id": "U3-Q3",
    "unit": 3,
    "question": "Which keyword is used to define an exception handling block?",
    "options": {
      "A": "catch",
      "B": "handle",
      "C": "try",
      "D": "throw"
    }
  },
  {
    "id": "U3-Q4",
    "unit": 3,
    "question": "What happens if an exception is not caught in a program?",
    "options": {
      "A": "The program terminates abruptly",
      "B": "The exception is ignored",
      "C": "The exception is caught by the JVM",
      "D": "The program continues to execute normally"
    }
  },
  {
    "id": "U3-Q5",
    "unit": 3,
    "question": "Which of the following exceptions is thrown when a division by zero occurs?",
    "options": {
      "A": "ArithmeticException",
      "B": "NullPointerException",
      "C": "ArrayIndexOutOfBoundsException",
      "D": "ClassCastException"
    }
  },
  {
    "id": "U3-Q6",
    "unit": 3,
    "question": "Which of the following is true about the `finally` block?",
    "options": {
      "A": "It executes only if an exception is thrown",
      "B": "It is optional and executes regardless of\nwhether an exception is thrown or not",
      "C": "It must immediately follow a `try` block",
      "D": "It can contain another `try` block"
    }
  },
  {
    "id": "U3-Q7",
    "unit": 3,
    "question": "Which of the following is used when different types of exceptions need to be handled separately?",
    "options": {
      "A": "Multiple catch clauses",
      "B": "Multiple finally blocks",
      "C": "Multiple main() methods",
      "D": "Multiple throw statements"
    }
  },
  {
    "id": "U3-Q8",
    "unit": 3,
    "question": "Which block is used to handle an exception generated in a try block?",
    "options": {
      "A": "throw",
      "B": "throws",
      "C": "catch",
      "D": "finally"
    }
  },
  {
    "id": "U3-Q9",
    "unit": 3,
    "question": "Which of the following is not an unchecked exception?",
    "options": {
      "A": "NullPointerException",
      "B": "IOException",
      "C": "ArithmeticException",
      "D": "ArrayIndexOutOfBoundsException"
    }
  },
  {
    "id": "U3-Q10",
    "unit": 3,
    "question": "Which keyword is used to throw an exception manually?",
    "options": {
      "A": "throws",
      "B": "throw",
      "C": "Try",
      "D": "catch"
    }
  },
  {
    "id": "U3-Q11",
    "unit": 3,
    "question": "Which method is used to retrieve the detailed message of an exception?",
    "options": {
      "A": "printStackTrace()",
      "B": "getMessage()",
      "C": "toString()",
      "D": "getCause()"
    }
  },
  {
    "id": "U3-Q12",
    "unit": 3,
    "question": "What type of exceptions can be caught by the `catch` block?",
    "options": {
      "A": "Only unchecked exceptions",
      "B": "Only checked exceptions",
      "C": "Both checked and unchecked exceptions",
      "D": "Only runtime exceptions"
    }
  },
  {
    "id": "U3-Q13",
    "unit": 3,
    "question": "Which of the following blocks should be used to close resources like file streams in Java?",
    "options": {
      "A": "catch",
      "B": "finally",
      "C": "try",
      "D": "throw"
    }
  },
  {
    "id": "U3-Q14",
    "unit": 3,
    "question": "What will happen if an exception is thrown inside a `finally` block?",
    "options": {
      "A": "The program terminates immediately",
      "B": "The exception is ignored",
      "C": "The exception propagates up the call stack",
      "D": "It overrides any exception thrown in the `try` or `catch` blocks"
    }
  },
  {
    "id": "U3-Q15",
    "unit": 3,
    "question": "What happens if an exception is not handled by any catch block?",
    "options": {
      "A": "It is automatically ignored",
      "B": "The program continues normally",
      "C": "It becomes an uncaught exception",
      "D": "It is converted into a warning"
    }
  },
  {
    "id": "U3-Q16",
    "unit": 3,
    "question": "Thread priority in Java is?",
    "options": {
      "A": "Integer",
      "B": "Float",
      "C": "double",
      "D": "long"
    }
  },
  {
    "id": "U3-Q17",
    "unit": 3,
    "question": "What is a thread in Java?",
    "options": {
      "A": "A lightweight process that runs\nindependently within a program",
      "B": "A data structure to store variables",
      "C": "A type of loop",
      "D": "A memory allocation unit in Java"
    }
  },
  {
    "id": "U3-Q18",
    "unit": 3,
    "question": "Which interface is used to create a thread in Java?",
    "options": {
      "A": "Processor",
      "B": "Executor",
      "C": "Threadable",
      "D": "Runnable"
    }
  },
  {
    "id": "U3-Q19",
    "unit": 3,
    "question": "Which class is used to create a thread in Java?",
    "options": {
      "A": "Thread",
      "B": "Runnable",
      "C": "Process",
      "D": "Executor"
    }
  },
  {
    "id": "U3-Q20",
    "unit": 3,
    "question": "How can synchronization be achieved in Java threads?",
    "options": {
      "A": "Using the synchronized keyword",
      "B": "Using the volatile keyword",
      "C": "Using the final keyword.",
      "D": "Using the static keyword"
    }
  },
  {
    "id": "U3-Q21",
    "unit": 3,
    "question": "What is the purpose of the join() method in Java threads?",
    "options": {
      "A": "To interrupt the execution of a thread",
      "B": "To wait for a thread to finish its execution",
      "C": "To schedule the execution of a thread",
      "D": "To notify a thread to stop execution"
    }
  },
  {
    "id": "U3-Q22",
    "unit": 3,
    "question": "Which method is used to start the execution of a thread?",
    "options": {
      "A": "start()",
      "B": "run()",
      "C": "execute()",
      "D": "begin()"
    }
  },
  {
    "id": "U3-Q23",
    "unit": 3,
    "question": "What is the maximum number of threads that can be created in a Java program?",
    "options": {
      "A": "There is no fixed limit",
      "B": "It depends on the amount of available memory",
      "C": "It depends on the number of CPU cores.",
      "D": "It is limited to 100 threads."
    }
  },
  {
    "id": "U3-Q24",
    "unit": 3,
    "question": "What is the main advantage of multithreading in Java?",
    "options": {
      "A": "Improved program performance",
      "B": "Simplified program structure",
      "C": "Reduced memory usage",
      "D": "Elimination of runtime errors"
    }
  },
  {
    "id": "U3-Q25",
    "unit": 3,
    "question": "In Java, what is the purpose of the sleep() method in threads?",
    "options": {
      "A": "It terminates all threads in the program",
      "B": "It pauses the execution of the current\nthread for a specified duration",
      "C": "It resumes the execution of a thread",
      "D": "It pauses the execution of all threads"
    }
  },
  {
    "id": "U3-Q26",
    "unit": 3,
    "question": "What is the main thread in a Java program?",
    "options": {
      "A": "A thread created by the user",
      "B": "The first thread that executes when a\nprogram starts",
      "C": "A thread that runs only when other threads have completed",
      "D": "A thread that manages system resources"
    }
  },
  {
    "id": "U3-Q27",
    "unit": 3,
    "question": "What does the isAlive() method do?",
    "options": {
      "A": "Checks if a thread has completed execution",
      "B": "Checks if a thread is paused",
      "C": "Checks if a thread is running",
      "D": "Checks if a thread is waiting"
    }
  },
  {
    "id": "U3-Q28",
    "unit": 3,
    "question": "What is the default priority of a thread in Java?",
    "options": {
      "A": "1",
      "B": "5",
      "C": "7",
      "D": "10"
    }
  },
  {
    "id": "U3-Q29",
    "unit": 3,
    "question": "Which method is used to wait for a thread to complete its execution?",
    "options": {
      "A": "isAlive()",
      "B": "start()",
      "C": "waitFor()",
      "D": "join()"
    }
  },
  {
    "id": "U3-Q30",
    "unit": 3,
    "question": "What is the output of the following code?\ntry {\nint a = 10 / 0;\nSystem.out.println(a);\n} catch(ArithmeticException e) {\nSystem.out.println(\"Exception Error\");\n}",
    "options": {
      "A": "0",
      "B": "Exception Error",
      "C": "10",
      "D": "Compilation error"
    }
  }
];

export const UNIT_3_QUESTIONS: MCQQuestion[] = RAW_UNIT_3.map((q) => ({
  ...q,
  ...ANSWER_KEYS[q.id],
}));
