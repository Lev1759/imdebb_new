import { SignUpForm } from "@/components/signup-form";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="/" className="flex items-center gap-2 self-center font-medium">
          <div className="flex items-center justify-center rounded-md bg-white text-primary-foreground">
            <Image
              src="/EssenceLogo.png"
              alt="Essence Pay Logo"
              width={200}
              height={200}
              className="w-auto h-12 lg:h-20 my-4"
              priority
            />
          </div>
        </a>
        <SignUpForm />
      </div>
    </div>
  );
}
