import { MCQQuestion } from '../types/mcq';
import { ANSWER_KEYS } from './answerKeys';

const RAW_UNIT_4: Array<Omit<MCQQuestion, 'correctAnswer' | 'explanation' | 'verified' | 'reviewNote'>> = [
  {
    "id": "U4-Q1",
    "unit": 4,
    "question": "Which method is used to create a new file in Java?",
    "options": {
      "A": "File.newFile()",
      "B": "File.createNewFile()",
      "C": "File.makeFile()",
      "D": "File.writeFile()"
    }
  },
  {
    "id": "U4-Q2",
    "unit": 4,
    "question": "How do you check if a file exists in Java?",
    "options": {
      "A": "File.isExist()",
      "B": "File.exists()",
      "C": "File.isFile()",
      "D": "File.checkFile()"
    }
  },
  {
    "id": "U4-Q3",
    "unit": 4,
    "question": "Which method in the File class is used to delete a file?",
    "options": {
      "A": "remove()",
      "B": "deleteFile()",
      "C": "delete()",
      "D": "erase()"
    }
  },
  {
    "id": "U4-Q4",
    "unit": 4,
    "question": "What does the length() method of the File class return?",
    "options": {
      "A": "The number of lines in the file",
      "B": "The number of words in the file",
      "C": "The size of the file in bytes",
      "D": "The number of characters in the file"
    }
  },
  {
    "id": "U4-Q5",
    "unit": 4,
    "question": "Which method would you use to list all the files in a directory in Java?",
    "options": {
      "A": "listFiles()",
      "B": "getFiles()",
      "C": "allFiles()",
      "D": "readFiles()"
    }
  },
  {
    "id": "U4-Q6",
    "unit": 4,
    "question": "What is the return type of the renameTo() method in the File class?",
    "options": {
      "A": "void",
      "B": "boolean",
      "C": "int",
      "D": "String"
    }
  },
  {
    "id": "U4-Q7",
    "unit": 4,
    "question": "Which stream is typically used for reading text files in Java?",
    "options": {
      "A": "FileInputStream",
      "B": "ObjectInputStream",
      "C": "FileReader",
      "D": "DataInputStream"
    }
  },
  {
    "id": "U4-Q8",
    "unit": 4,
    "question": "What does the mkdir() method do in the File class?",
    "options": {
      "A": "Creates a new directory",
      "B": "Deletes a directory",
      "C": "Lists the contents of a directory",
      "D": "Renames a directory"
    }
  },
  {
    "id": "U4-Q9",
    "unit": 4,
    "question": "Which method is used to check if a file is a directory in Java?",
    "options": {
      "A": "isFile()",
      "B": "isDirectory()",
      "C": "isFolder()",
      "D": "isDir()"
    }
  },
  {
    "id": "U4-Q10",
    "unit": 4,
    "question": "How can you create a temporary file in Java?",
    "options": {
      "A": "File.createTempFile()",
      "B": "File.createTemp()",
      "C": "File.makeTempFile()",
      "D": "File.createFile()"
    }
  },
  {
    "id": "U4-Q11",
    "unit": 4,
    "question": "What is autoboxing?",
    "options": {
      "A": "Converting an object into a primitive",
      "B": "Converting a primitive value into its corresponding wrapper object",
      "C": "Converting a String into an integer",
      "D": "Converting an array into a collection"
    }
  },
  {
    "id": "U4-Q12",
    "unit": 4,
    "question": "Which collection class allows elements to be accessed using an index?",
    "options": {
      "A": "HashSet",
      "B": "ArrayList",
      "C": "HashMap",
      "D": "File"
    }
  },
  {
    "id": "U4-Q13",
    "unit": 4,
    "question": "Which collection does NOT allow duplicate elements",
    "options": {
      "A": "ArrayList",
      "B": "LinkedList",
      "C": "LinkedList",
      "D": "List"
    }
  },
  {
    "id": "U4-Q14",
    "unit": 4,
    "question": "Which method is used to get the name of a file in Java?",
    "options": {
      "A": "getFileName()",
      "B": "getName()",
      "C": "fileName()",
      "D": "nameFile()"
    }
  },
  {
    "id": "U4-Q15",
    "unit": 4,
    "question": "Which class is commonly used to write character data to a file?",
    "options": {
      "A": "FileInputStream",
      "B": "FileReader",
      "C": "FileWriter",
      "D": "DataInputStream"
    }
  },
  {
    "id": "U4-Q16",
    "unit": 4,
    "question": "Which method of File returns true if the specified path represents a directory?",
    "options": {
      "A": "isFolder()",
      "B": "isDirectory()",
      "C": "checkDirectory()",
      "D": "hasDirectory()"
    }
  },
  {
    "id": "U4-Q17",
    "unit": 4,
    "question": "Which class can be used to read text line by line from a file?",
    "options": {
      "A": "FileWriter",
      "B": "FileOutputStream",
      "C": "BufferedReader",
      "D": "ObjectOutputStream"
    }
  },
  {
    "id": "U4-Q18",
    "unit": 4,
    "question": "Which package contains the File class in Java?",
    "options": {
      "A": "java.lang",
      "B": "java.net",
      "C": "java.util",
      "D": "java.io"
    }
  },
  {
    "id": "U4-Q19",
    "unit": 4,
    "question": "The package contains all the classes and interfaces for the collection framework.",
    "options": {
      "A": "java.collection",
      "B": "java.util",
      "C": "java.org",
      "D": "java.com"
    }
  },
  {
    "id": "U4-Q20",
    "unit": 4,
    "question": "The class implements the Set interface which is a subinterface of the Collection interface.",
    "options": {
      "A": "Stack",
      "B": "StackSet",
      "C": "HashSet",
      "D": "Hash"
    }
  },
  {
    "id": "U4-Q21",
    "unit": 4,
    "question": "Java ArrayList class can contain elements.",
    "options": {
      "A": "mixed type",
      "B": "unique",
      "C": "primitive data types",
      "D": "duplicate"
    }
  },
  {
    "id": "U4-Q22",
    "unit": 4,
    "question": "ArrayLists are known as arrays.",
    "options": {
      "A": "dynamic",
      "B": "fixed",
      "C": "static",
      "D": "non-resizable"
    }
  },
  {
    "id": "U4-Q23",
    "unit": 4,
    "question": "The class in Java inherits the AbstractList class and implements the List interface",
    "options": {
      "A": "LinkedList",
      "B": "ArrayList",
      "C": "CircularList",
      "D": "Array"
    }
  },
  {
    "id": "U4-Q24",
    "unit": 4,
    "question": "Java is an interface that is practiced in order to iterate over a collection of Java object\ncomponents entirety one by one.",
    "options": {
      "A": "Swing",
      "B": "Array",
      "C": "Iterator",
      "D": "Package"
    }
  },
  {
    "id": "U4-Q25",
    "unit": 4,
    "question": "The Java Iterator only preserves the iteration in the direction.",
    "options": {
      "A": "two-way",
      "B": "reverse",
      "C": "mulitple",
      "D": "forward"
    }
  },
  {
    "id": "U4-Q26",
    "unit": 4,
    "question": "ArrayList manipulation is a little bit than the LinkedList in Java",
    "options": {
      "A": "slower",
      "B": "agile",
      "C": "faster",
      "D": "accelerated"
    }
  },
  {
    "id": "U4-Q27",
    "unit": 4,
    "question": "uses a doubly linked list internally to store the elements.",
    "options": {
      "A": "Array",
      "B": "LinkedList",
      "C": "ArrayList",
      "D": "Set"
    }
  },
  {
    "id": "U4-Q28",
    "unit": 4,
    "question": "The stack is the subclass of .",
    "options": {
      "A": "List",
      "B": "Array",
      "C": "Vector",
      "D": "String"
    }
  },
  {
    "id": "U4-Q29",
    "unit": 4,
    "question": "Which of the following is a numeric wrapper class in Java?",
    "options": {
      "A": "Character",
      "B": "Boolean",
      "C": "Double",
      "D": "String"
    }
  },
  {
    "id": "U4-Q30",
    "unit": 4,
    "question": "Which of the following statements demonstrates autoboxing of a character value?",
    "options": {
      "A": "char c = 'A';",
      "B": "Character c = 'A';",
      "C": "Character c = new String(\"A\");",
      "D": "String c = 'A';"
    }
  }
];

export const UNIT_4_QUESTIONS: MCQQuestion[] = RAW_UNIT_4.map((q) => ({
  ...q,
  ...ANSWER_KEYS[q.id],
}));
