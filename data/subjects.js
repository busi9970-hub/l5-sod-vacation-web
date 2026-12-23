// Study reference data. You must add your own subjects/questions in your own words.
export const subjects = [
  {
    id: "machine-learning",
    name: "Machine Learning",
    topics: ["Supervised learning", "Classification", "Evaluating a model"],
    materials: [
      { title: "Supervised learning", note: "Learning from labelled examples. Each row has the correct answer (the target) so the model can learn the pattern." },
      { title: "Classification", note: "Predicting a category such as Pass or Fail, not a number. Our project is a classification problem." },
      { title: "Evaluating a model", note: "Use accuracy, a confusion matrix, precision and recall on data the model has never seen before." },
    ],
    questions: [
      { id: 1, text: "What is supervised learning?", options: ["Learning from labelled examples", "Learning with no labels", "A type of database"], correct: 0 },
      { id: 2, text: "Which task is classification?", options: ["Predicting a category", "Predicting a number", "Sorting files"], correct: 0 },
      { id: 3, text: "What does a train/test split prevent?", options: ["Overfitting to seen data", "Missing values", "Slow code"], correct: 0 },
      { id: 4, text: "Which column does a model predict?", options: ["Target", "Feature", "Index"], correct: 0 },
      { id: 5, text: "Which library trains scikit-learn models?", options: ["sklearn", "Pandas alone", "Matplotlib"], correct: 0 },
      { id: 6, text: "A confusion matrix shows…", options: ["Correct and incorrect counts per class", "Chart colours", "File sizes"], correct: 0 },
      { id: 7, text: "Precision = …", options: ["TP / (TP + FP)", "TP / (TP + FN)", "TP / total"], correct: 0 },
      { id: 8, text: "Recall = …", options: ["TP / (TP + FN)", "TP / (TP + FP)", "TN / total"], correct: 0 },
      { id: 9, text: "What is overfitting?", options: ["Learning noise of training data", "Using too little data", "Deleting features"], correct: 0 },
      { id: 10, text: "Why clean data before training?", options: ["Garbage in, garbage out", "To make charts prettier", "To reduce rows"], correct: 0 },
    ],
  },
  {
    id: "react-nextjs",
    name: "React & Next.js",
    topics: ["Components and props", "State and effects", "App Router"],
    materials: [
      { title: "Components and props", note: "A component is a reusable UI function. Props are read-only values passed from a parent component." },
      { title: "State and effects", note: "useState keeps changing values such as answers and score; useEffect reads saved progress after render." },
      { title: "App Router", note: "Folders inside app/ define routes. page.js makes a page, layout.js wraps pages with shared UI, [id] makes a dynamic route." },
    ],
    questions: [
      { id: 1, text: "What is a React component?", options: ["A reusable UI function", "A CSS file", "A database table"], correct: 0 },
      { id: 2, text: "JSX uses which attribute instead of class?", options: ["className", "class", "cssClass"], correct: 0 },
      { id: 3, text: "Props are…", options: ["Read-only inputs from a parent", "Mutable local data", "Global variables"], correct: 0 },
      { id: 4, text: "Which hook keeps changing values?", options: ["useState", "useMemo", "useRef"], correct: 0 },
      { id: 5, text: "useEffect with [] runs…", options: ["Once after first render", "Every render", "Never"], correct: 0 },
      { id: 6, text: "Lists need unique…", options: ["keys", "classes", "ids in CSS"], correct: 0 },
      { id: 7, text: "Which file defines a route page in App Router?", options: ["page.js", "index.html", "route.js"], correct: 0 },
      { id: 8, text: "Dynamic route segment uses…", options: ["[id]", "{id}", ":id"], correct: 0 },
      { id: 9, text: "A Client Component starts with…", options: ['"use client"', '"use server"', '"use strict"'], correct: 0 },
      { id: 10, text: "Shared UI across pages lives in…", options: ["layout.js", "loading.js", "error.js"], correct: 0 },
    ],
  },
];
