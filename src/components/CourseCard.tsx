import { Clock, BarChart3, User, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Course } from "@/data/courses";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface CourseCardProps {
  course: Course;
}

const CourseCard = ({ course }: CourseCardProps) => {
  const difficultyColor = {
    Beginner: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Intermediate: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl animate-fade-in">
      <div className="relative overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
          ₹{course.price.toLocaleString("en-IN")}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className={difficultyColor[course.difficulty]}>
            {course.difficulty}
          </Badge>
        </div>
        <h3 className="font-display text-xl font-semibold text-card-foreground leading-tight">
          {course.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {course.shortDescription}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <BarChart3 className="h-4 w-4" />
            <span>{course.difficulty}</span>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
          <User className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium text-sm text-card-foreground">
              {course.instructor.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {course.instructor.designation}
            </p>
            <p className="text-xs text-muted-foreground">
              {course.instructor.department}
            </p>
          </div>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="syllabus" className="border-none">
            <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                View Syllabus
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-3 pt-2">
                {course.syllabus.map((module, index) => (
                  <div key={index} className="space-y-1">
                    <p className="font-medium text-sm text-card-foreground">
                      {module.module}
                    </p>
                    <ul className="text-xs text-muted-foreground space-y-0.5 pl-4">
                      {module.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="list-disc">
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="space-y-2">
          <p className="text-xs font-medium text-card-foreground">Highlights:</p>
          <ul className="grid grid-cols-1 gap-1">
            {course.highlights.map((highlight, index) => (
              <li
                key={index}
                className="text-xs text-muted-foreground flex items-center gap-2"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button asChild className="w-full" size="lg">
          <Link to={`/payment/${course.id}`}>
            Buy Now - ₹{course.price.toLocaleString("en-IN")}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CourseCard;