import { Link } from "react-router-dom";
import { CheckCircle, BookOpen, Code, GitBranch, Database, Box, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const modules = [
  {
    title: "Module 1: Python Basics",
    icon: BookOpen,
    lessons: ["Introduction to Python", "Variables & Data Types", "Basic Operations", "Your First Program"],
  },
  {
    title: "Module 2: Control Flow",
    icon: GitBranch,
    lessons: ["If Statements", "Loops (for & while)", "Break & Continue", "Nested Conditions"],
  },
  {
    title: "Module 3: Functions",
    icon: Code,
    lessons: ["Defining Functions", "Parameters & Arguments", "Return Values", "Lambda Functions"],
  },
  {
    title: "Module 4: Data Structures",
    icon: Database,
    lessons: ["Lists & Tuples", "Dictionaries", "Sets", "List Comprehensions"],
  },
  {
    title: "Module 5: OOP Fundamentals",
    icon: Box,
    lessons: ["Classes & Objects", "Inheritance", "Encapsulation", "Polymorphism"],
  },
  {
    title: "Module 6: Final Projects",
    icon: Rocket,
    lessons: ["Calculator App", "Todo List", "Web Scraper", "Data Analyzer"],
  },
];

const Study = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Course <span className="gradient-text">Modules</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Master Python step by step with our comprehensive curriculum designed for beginners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {modules.map((module, index) => {
              const IconComponent = module.icon;
              return (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform">
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground">Module {index + 1}</span>
                      <h3 className="text-lg font-semibold">{module.title.split(": ")[1]}</h3>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <li key={lessonIndex} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="text-accent flex-shrink-0" size={16} />
                        <span className="text-sm">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">{module.lessons.length} lessons</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Study;
