"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const ResetForm = ({ className, ...props }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const isValidEmail = (email) => {
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setError("Email is invalid");
      return;
    }

    try {
      setIsLoading(true);
      const url = process.env.NEXT_PUBLIC_API_URL + "/auth/forgot-password";
      const res = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({ email }),
      });
      console.log(res);
      if (res?.error == null) {
        toast("Mail Sent!", {
          description: "Reset mail sent successful",
        });
        setIsOpen(true);
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 relative", className)} {...props}>
      {isOpen && (
        <div className="absolute inset-0 bg-transparent opacity-100 lg:p-40">
          <div className="absolute inset-8 left-0 right-0 flex flex-col items-center justify-center bg-gray-50 max-w-xl mx-auto p-20 z-50">
            <p className="text-center">
              Reset Email has been sent, check your inbox and follow the
              instructions to recover your password
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-6 border border-gray-300 py-2 px-4"
            >
              Close
            </button>
          </div>
        </div>
      )}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Reset password</CardTitle>
          <CardDescription>
            Use your registered email address to reset your paasword
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              <div className="grid gap-6">
                {error && (
                  <p className="text-sm text-red-500 text-center">
                    {error && error}
                  </p>
                )}
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    className="placeholder:text-gray-300"
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600">
                  {isLoading ? "Processing..." : " Submit"}
                </Button>
              </div>
              <div className="text-center text-sm">
                Don&apos;t have an account?{" "}
                <a href="/auth/signup" className="underline underline-offset-4">
                  Sign up
                </a>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetForm;
