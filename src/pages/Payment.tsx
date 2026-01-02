import { useParams, Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle, QrCode, Smartphone } from "lucide-react";
import { courses } from "@/data/courses";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

const Payment = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12 flex items-center justify-center">
          <Card className="max-w-md w-full text-center p-8">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Course Not Found
            </h2>
            <p className="text-muted-foreground mb-6">
              The course you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link to="/">Back to Courses</Link>
            </Button>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container py-8 md:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="font-display text-2xl">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="h-24 w-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-card-foreground">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {course.duration} • {course.difficulty}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Instructor: {course.instructor.name}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Course Price</span>
                  <span className="text-card-foreground">₹{course.price.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Platform Fee</span>
                  <span className="text-card-foreground">₹0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (18%)</span>
                  <span className="text-card-foreground">Included</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center">
                <span className="font-display text-lg font-semibold text-card-foreground">
                  Total Amount
                </span>
                <span className="font-display text-2xl font-bold text-primary">
                  ₹{course.price.toLocaleString("en-IN")}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Payment Section */}
          <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="font-display text-2xl">Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* UPI Only Notice */}
              <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary">
                <Smartphone className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-medium text-card-foreground">UPI Payment Only</p>
                  <p className="text-sm text-muted-foreground">
                    We accept payments via UPI apps like Google Pay, PhonePe, Paytm, etc.
                  </p>
                </div>
              </div>

              {/* QR Code Section with Error */}
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-sm font-medium text-card-foreground mb-4">
                    Scan QR Code to Pay
                  </p>
                  
                  {/* Mock QR Code Placeholder with Error State */}
                  <div className="relative mx-auto w-48 h-48 rounded-xl border-2 border-dashed border-border bg-muted flex items-center justify-center">
                    <QrCode className="h-16 w-16 text-muted-foreground/30" />
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <AlertTriangle className="h-12 w-12 text-destructive animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Error Alert */}
                <Alert variant="destructive" className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>QR Code Generation Failed</AlertTitle>
                  <AlertDescription>
                    Unable to generate payment QR code. Our payment gateway is currently experiencing issues. 
                    Please try again later or contact support at support@mujstore.edu.in
                  </AlertDescription>
                </Alert>

                {/* Retry Button */}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    // This is intentionally non-functional for the demo
                  }}
                >
                  Try Again
                </Button>

              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Payment;