import { ChevronRight, CheckCircle } from "lucide-react";

const modules = [
  {
    title: "Module 1: Python Basics",
    lessons: ["Introduction to Python", "Variables & Data Types", "Basic Operations", "Your First Program"],
  },
  {
    title: "Module 2: Control Flow",
    lessons: ["If Statements", "Loops (for & while)", "Break & Continue", "Nested Conditions"],
  },
  {
    title: "Module 3: Functions",
    lessons: ["Defining Functions", "Parameters & Arguments", "Return Values", "Lambda Functions"],
  },
  {
    title: "Module 4: Data Structures",
    lessons: ["Lists & Tuples", "Dictionaries", "Sets", "List Comprehensions"],
  },
  {
    title: "Module 5: OOP Fundamentals",
    lessons: ["Classes & Objects", "Inheritance", "Encapsulation", "Polymorphism"],
  },
  {
    title: "Module 6: Final Projects",
    lessons: ["Calculator App", "Todo List", "Web Scraper", "Data Analyzer"],
  },
];

const Curriculum = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Course <span className="gradient-text">Curriculum</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A structured learning path from complete beginner to confident Python developer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center font-bold text-primary-foreground">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold">{module.title}</h3>
              </div>
              <ul className="space-y-2">
                {module.lessons.map((lesson, lessonIndex) => (
                  <li key={lessonIndex} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="text-accent flex-shrink-0" size={16} />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
