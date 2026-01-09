import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Target, Zap } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-headline text-base font-semibold uppercase tracking-wider text-primary">
            The Laptop City
          </p>
          <h1 className="mt-2 font-headline text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            About Babakay
          </h1>
          <p className="mx-auto mt-5 max-w-prose text-xl text-muted-foreground">
            Your one-stop shop for the latest gadgets. We are dedicated to providing the best computers, accessories, and expert consultancy.
          </p>
        </div>

        <div className="prose prose-lg mx-auto mt-12 text-muted-foreground">
          <p>
            Welcome to Babakay, your premier destination for high-quality computers and accessories. As a subsidiary of{' '}
            <strong>Babakay Global Services Limited</strong>, we have established ourselves as a trusted name in the tech industry,
            offering a wide range of products from top brands, coupled with expert consultancy services to meet all your technology needs.
          </p>
          <p>
            Our journey began with a simple mission: to make the latest technology accessible to everyone, from students and professionals
            to businesses and tech enthusiasts. We pride ourselves on our curated selection of products, ensuring that every item we sell
            meets our high standards of performance, reliability, and value.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-y-10 md:grid-cols-3 md:gap-x-10">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Building className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 font-headline text-lg font-medium text-foreground">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                To be the leading provider of computers and accessories, offering an unparalleled shopping experience through a diverse product range, competitive pricing, and exceptional customer service.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Target className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 font-headline text-lg font-medium text-foreground">Our Vision</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                To empower our customers by providing them with the technology and expertise they need to succeed in a digital world. We aim to be more than just a retailer, but a trusted partner in their tech journey.
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Zap className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 font-headline text-lg font-medium text-foreground">Our Values</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                We believe in integrity, innovation, and customer-centricity. These values guide every decision we make, from the products we stock to the consultancy services we provide.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
