import { courses } from "@/data/courses";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { GraduationCap, Award, Users, BookOpen } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5OTkiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          
          <div className="container relative">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <GraduationCap className="h-4 w-4" />
                Official Store of Manipal University Jaipur
              </div>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Welcome to{" "}
                <span className="text-primary">mujstore</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Elevate your career with industry-recognized courses designed by MUJ faculty. 
                Learn AI, Machine Learning, Data Science, and more.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12 max-w-4xl mx-auto">
              {[
                { icon: BookOpen, label: "Courses", value: "2+" },
                { icon: Users, label: "Students", value: "500+" },
                { icon: Award, label: "Certifications", value: "100%" },
                { icon: GraduationCap, label: "Expert Faculty", value: "10+" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-xl bg-card border border-border animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <stat.icon className="h-6 w-6 mx-auto text-primary mb-2" />
                  <p className="font-display text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section className="py-16 md:py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Featured Courses
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore our curated selection of professional courses designed to give you 
                the skills employers are looking for.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {courses.map((course, index) => (
                <div key={course.id} style={{ animationDelay: `${index * 0.15}s` }}>
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose MUJ Section */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Choose MUJ Courses?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                {
                  title: "Expert Faculty",
                  description: "Learn from experienced professors and industry professionals who bring real-world insights to every lesson.",
                },
                {
                  title: "Industry-Aligned Curriculum",
                  description: "Our courses are designed in collaboration with leading companies to ensure you learn skills that matter.",
                },
                {
                  title: "Placement Support",
                  description: "Get access to MUJ's extensive industry network and placement assistance to kickstart your career.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;