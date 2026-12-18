import { MCQQuestion } from '../types/mcq';
import { ANSWER_KEYS } from './answerKeys';

const RAW_UNIT_5: Array<Omit<MCQQuestion, 'correctAnswer' | 'explanation' | 'verified' | 'reviewNote'>> = [
  {
    "id": "U5-Q1",
    "unit": 5,
    "question": "JavaFX is mainly used for developing:",
    "options": {
      "A": "Database applications",
      "B": "GUI applications",
      "C": "Operating systems",
      "D": "Network protocols"
    }
  },
  {
    "id": "U5-Q2",
    "unit": 5,
    "question": "Which method is the entry point of a JavaFX application?",
    "options": {
      "A": "main()",
      "B": "start()",
      "C": "run()",
      "D": "init()"
    }
  },
  {
    "id": "U5-Q3",
    "unit": 5,
    "question": "Which class is used as the entry point for a JavaFX application?",
    "options": {
      "A": "JFrame",
      "B": "Application",
      "C": "Window",
      "D": "JavaFX"
    }
  },
  {
    "id": "U5-Q4",
    "unit": 5,
    "question": "Which object represents the main window in JavaFX?",
    "options": {
      "A": "Scene",
      "B": "Pane",
      "C": "Stage",
      "D": "Label"
    }
  },
  {
    "id": "U5-Q5",
    "unit": 5,
    "question": "Which object is placed inside a Stage to display the user interface?",
    "options": {
      "A": "Scene",
      "B": "Button",
      "C": "Event",
      "D": "Alert"
    }
  },
  {
    "id": "U5-Q6",
    "unit": 5,
    "question": "Which JavaFX class is used to create a text label?",
    "options": {
      "A": "Text",
      "B": "Label",
      "C": "String",
      "D": "TextField"
    }
  },
  {
    "id": "U5-Q7",
    "unit": 5,
    "question": "Which method must be implemented when using EventHandler<ActionEvent>?",
    "options": {
      "A": "action()",
      "B": "event()",
      "C": "handle()",
      "D": "process()"
    }
  },
  {
    "id": "U5-Q8",
    "unit": 5,
    "question": "Which JavaFX control is used to create a clickable button?",
    "options": {
      "A": "Button",
      "B": "Label",
      "C": "Pane",
      "D": "Stage"
    }
  },
  {
    "id": "U5-Q9",
    "unit": 5,
    "question": "Which layout arranges controls vertically?",
    "options": {
      "A": "HBox",
      "B": "VBox",
      "C": "Stage",
      "D": "Scene"
    }
  },
  {
    "id": "U5-Q10",
    "unit": 5,
    "question": "Which JavaFX control is used to display non-editable text?",
    "options": {
      "A": "TextField",
      "B": "Label",
      "C": "Button",
      "D": "TextArea"
    }
  },
  {
    "id": "U5-Q11",
    "unit": 5,
    "question": "Which method is commonly used to display a JavaFX Stage?",
    "options": {
      "A": "show()",
      "B": "display()",
      "C": "display()",
      "D": "visible()"
    }
  },
  {
    "id": "U5-Q12",
    "unit": 5,
    "question": "Which method is used to handle a button click?",
    "options": {
      "A": "setOnClick()",
      "B": "setOnAction()",
      "C": "setOnButton()",
      "D": "setOnEvent()"
    }
  },
  {
    "id": "U5-Q13",
    "unit": 5,
    "question": "Which interface is commonly used for handling JavaFX action events?",
    "options": {
      "A": "EventHandler<ActionEvent>",
      "B": "ActionListener",
      "C": "MouseListener",
      "D": "KeyListener"
    }
  },
  {
    "id": "U5-Q14",
    "unit": 5,
    "question": "Which event is generated when a key is pressed?",
    "options": {
      "A": "MouseEvent",
      "B": "KeyEvent",
      "C": "ActionEvent",
      "D": "WindowEvent"
    }
  },
  {
    "id": "U5-Q15",
    "unit": 5,
    "question": "Which method is used to handle a key press event?",
    "options": {
      "A": "setOnKeyPressed()",
      "B": "setOnKeyClicked()",
      "C": "setOnKeyAction()",
      "D": "setOnKeyboard()"
    }
  },
  {
    "id": "U5-Q16",
    "unit": 5,
    "question": "Which method is used to handle a mouse click?",
    "options": {
      "A": "setOnMousePressed()",
      "B": "setOnMouseClicked()",
      "C": "setOnClickMouse()",
      "D": "setMouseClicked()"
    }
  },
  {
    "id": "U5-Q17",
    "unit": 5,
    "question": "Which control allows the user to select an item from a list?",
    "options": {
      "A": "Label",
      "B": "ComboBox",
      "C": "TextField",
      "D": "Button"
    }
  },
  {
    "id": "U5-Q18",
    "unit": 5,
    "question": "Which control is used to select or deselect an option?",
    "options": {
      "A": "CheckBox",
      "B": "Label",
      "C": "TextField",
      "D": "Stage"
    }
  },
  {
    "id": "U5-Q19",
    "unit": 5,
    "question": "Which class is used to display a dialog box in JavaFX?",
    "options": {
      "A": "DialogBox",
      "B": "MessageBox",
      "C": "Alert",
      "D": "Window"
    }
  },
  {
    "id": "U5-Q20",
    "unit": 5,
    "question": "Which sequence correctly represents the basic structure of a JavaFX application?",
    "options": {
      "A": "Scene → Stage → Application → start()",
      "B": "Application → start() → Stage → Scene",
      "C": "Stage → Application → Scene → start()",
      "D": "Application → Scene → start() → Stage"
    }
  },
  {
    "id": "U5-Q21",
    "unit": 5,
    "question": "Which Alert type is used to display a warning message?",
    "options": {
      "A": "INFORMATION",
      "B": "WARNING",
      "C": "CONFIRMATION",
      "D": "QUESTION"
    }
  },
  {
    "id": "U5-Q22",
    "unit": 5,
    "question": "Which statement correctly creates an information alert?",
    "options": {
      "A": "new Alert(Alert.INFORMATION)",
      "B": "new Alert(Alert.AlertType.INFORMATION)",
      "C": "new InformationAlert()",
      "D": "Alert.createInformation()"
    }
  },
  {
    "id": "U5-Q23",
    "unit": 5,
    "question": "Which JavaFX component can contain other UI controls?",
    "options": {
      "A": "Pane",
      "B": "Label",
      "C": "Button",
      "D": "TextField"
    }
  },
  {
    "id": "U5-Q24",
    "unit": 5,
    "question": "Which control can be used to display output as text?",
    "options": {
      "A": "Label",
      "B": "Stage",
      "C": "Scene",
      "D": "Pane"
    }
  },
  {
    "id": "U5-Q25",
    "unit": 5,
    "question": "Which JavaFX control is used to accept single-line text input from the user?",
    "options": {
      "A": "Label",
      "B": "Button",
      "C": "TextField",
      "D": "TextArea"
    }
  },
  {
    "id": "U5-Q26",
    "unit": 5,
    "question": "Which layout pane arranges JavaFX nodes in a single horizontal row?",
    "options": {
      "A": "VBox",
      "B": "HBox",
      "C": "GridPane",
      "D": "BorderPane"
    }
  },
  {
    "id": "U5-Q27",
    "unit": 5,
    "question": "Which layout pane arranges JavaFX nodes in a single vertical column?",
    "options": {
      "A": "HBox",
      "B": "GridPane",
      "C": "VBox",
      "D": "StackPane"
    }
  },
  {
    "id": "U5-Q28",
    "unit": 5,
    "question": "Which method is used to display a JavaFX Stage?",
    "options": {
      "A": "open()",
      "B": "display()",
      "C": "show()",
      "D": "visible()"
    }
  },
  {
    "id": "U5-Q29",
    "unit": 5,
    "question": "Which JavaFX class is commonly used to display a pop-up message to the user?",
    "options": {
      "A": "DialogBox",
      "B": "Message",
      "C": "Alert",
      "D": "PopupWindow"
    }
  },
  {
    "id": "U5-Q30",
    "unit": 5,
    "question": "Which method is used to set the text displayed on a JavaFX Button?",
    "options": {
      "A": "display()",
      "B": "setValue()",
      "C": "setText()",
      "D": "setLabel()"
    }
  }
];

export const UNIT_5_QUESTIONS: MCQQuestion[] = RAW_UNIT_5.map((q) => ({
  ...q,
  ...ANSWER_KEYS[q.id],
}));
