import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Target, Zap } from "lucide-react";

export default function AboutUsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-headline text-base font-semibold uppercase tracking-wider text-primary">
            Immdebb Nigeria Limited
          </p>
          <h1 className="mt-2 font-headline text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            About Immedebb
          </h1>
          <p className="mx-auto mt-5 max-w-prose text-xl text-muted-foreground">
            A trusted corporate branding and printing partner, known for
            precision, reliability, and premium execution.
          </p>
        </div>

        <div className="prose prose-lg mx-auto mt-12 text-muted-foreground">
          <p>
            Immdebb Nigeria Limited is an integrated marketing Communication
            Outfit specializing in Strategic Advertising, General printing,
            Promotional items, Branding, Newspaper Advert, Signage and
            Experiential marketing.
            <strong>We</strong>, are determined to help clients with average
            budget achieve set advertising goals through well thought-out
            creative ideas with little spend and quality.
          </p>
          <p>
            Our strength is in our speed and ability to bend over backward in
            realizing your much desired dream of reaching your target audience.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-y-10 md:grid-cols-3 md:gap-x-10">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Building className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 font-headline text-lg font-medium text-foreground">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                To support our clients in reaching their target audience through
                pocket-friendly but well thought out creative ideas and
                executions.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Target className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 font-headline text-lg font-medium text-foreground">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                To be one of the industry best in Nigeria .
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Zap className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 font-headline text-lg font-medium text-foreground">
                  Our Values
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                We believe in integrity, innovation, and customer-centricity.
                These values guide every decision we make, from the products we
                stock to the consultancy services we provide.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
