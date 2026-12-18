import { MCQQuestion, UnitMeta } from '../types/mcq';
import { UNIT_1_QUESTIONS } from './unit1';
import { UNIT_2_QUESTIONS } from './unit2';
import { UNIT_3_QUESTIONS } from './unit3';
import { UNIT_4_QUESTIONS } from './unit4';
import { UNIT_5_QUESTIONS } from './unit5';

export const UNIT_METADATA: UnitMeta[] = [
  {
    unit: 1,
    title: 'Classes, Objects, Methods & Constructors',
    shortTitle: 'Classes & Objects',
    description: 'Core OOP building blocks: instantiation, reference variables, constructors, this keyword, and method overloading.',
    totalQuestions: UNIT_1_QUESTIONS.length,
  },
  {
    unit: 2,
    title: 'Inheritance, Abstract Classes, final & Packages',
    shortTitle: 'Inheritance & Packages',
    description: 'extends, super keyword, multilevel inheritance, method overriding, dynamic dispatch, abstract/final, and packages.',
    totalQuestions: UNIT_2_QUESTIONS.length,
  },
  {
    unit: 3,
    title: 'Exception Handling & Multithreading',
    shortTitle: 'Exceptions & Threads',
    description: 'try-catch-finally, checked vs unchecked exceptions, throw, Thread vs Runnable, synchronization, and thread lifecycle.',
    totalQuestions: UNIT_3_QUESTIONS.length,
  },
  {
    unit: 4,
    title: 'File I/O, Wrapper Classes & Collections',
    shortTitle: 'File I/O & Collections',
    description: 'java.io.File, FileReader/BufferedReader, autoboxing, ArrayList, LinkedList, HashSet, Stack, and Iterator.',
    totalQuestions: UNIT_4_QUESTIONS.length,
  },
  {
    unit: 5,
    title: 'JavaFX GUI Programming & Event Handling',
    shortTitle: 'JavaFX & Events',
    description: 'Application lifecycle, Stage, Scene, layout panes (VBox/HBox), controls, Alert dialogs, and EventHandler.',
    totalQuestions: UNIT_5_QUESTIONS.length,
  },
];

export const ALL_QUESTIONS: MCQQuestion[] = [
  ...UNIT_1_QUESTIONS,
  ...UNIT_2_QUESTIONS,
  ...UNIT_3_QUESTIONS,
  ...UNIT_4_QUESTIONS,
  ...UNIT_5_QUESTIONS,
];

export const QUESTIONS_BY_ID: Record<string, MCQQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByUnit(unit: number): MCQQuestion[] {
  return ALL_QUESTIONS.filter((q) => q.unit === unit);
}
