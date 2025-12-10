'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AboutPage() {
    const router = useRouter();
  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
        <button onClick={() => router.back()} className="flex items-center text-sm text-muted-foreground mb-6 hover:text-primary transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
        </button>
        <Card>
            <CardHeader>
                <CardTitle className="text-3xl font-bold font-science-gothic text-primary">About Flean Cc Shop</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
                <p>
                    Welcome to Flean Cc Shop, your premier destination for the most exclusive and sought-after digital cards on the market. We are passionate about curating a unique collection of digital assets for collectors and enthusiasts alike.
                </p>
                <p>
                    Our mission is to provide a secure, reliable, and user-friendly platform where you can discover, purchase, and trade rare digital cards. We believe in the future of digital collectibles and are committed to being at the forefront of this exciting industry.
                </p>
                <p>
                    Whether you are a seasoned collector or just starting your journey, Flean Cc Shop is here to provide you with top-tier assets and a seamless trading experience. Thank you for being a part of our community!
                </p>

                <div className="pt-4">
                  <h3 className="text-xl font-bold font-science-gothic text-primary mb-2">Important Details About Flean Cc Shop</h3>
                  <p>
                    At Falence.cc, we want to clarify that our platform is dedicated to providing high-quality career courses. Please don’t misinterpret our name—Falence.cc is not involved in any illegal activities. Instead, we offer expertly crafted courses designed to help you advance your career. The name “Falence.cc” combines my name, “Falence,” with “cc,” which stands for Career Courses, and “Shop,” indicating that this is a place to find valuable educational resources. Rest assured, there is nothing illegal here. When you purchase a course, you will receive a YouTube video link, granting you access to comprehensive learning material to boost your career and enhance your earning potential.
                  </p>
                </div>
            </CardContent>
        </Card>
    </main>
  );
}
