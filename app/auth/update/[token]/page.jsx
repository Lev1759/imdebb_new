"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CgSpinner } from "react-icons/cg";
import { toast } from "sonner";

const ResetPage = ({ params }) => {
  const [password, setPassword] = useState("");
  const [reNewPassword, setReNewPassword] = useState("");
  const [verified, setVerified] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();


  useEffect(() => {
    const verifyToken = async () => {
      try {
        const url = process.env.NEXT_PUBLIC_API_URL + "/auth/verify-token";
        const res = await fetch(url, {
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({ token: params.token }),
        });
        console.log(res);

        if (res.status === 400) {
          setError("Invalid or token has expired");
          setVerified(true);
        }

        if (res.status === 200) {
          setError("");
          setVerified(true);
          const userData = await res.json();
          setUser(userData);
        }
      } catch (error) {
        setError("Error: try again");
        console.log(error);
      }
    };
    verifyToken();
  }, [params.token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      if (password !== reNewPassword) {
        setError("Password did not match");
        return;
      }

      const url = process.env.NEXT_PUBLIC_API_URL + "/auth/resetpassword";
      const res = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({ password, email: user?.email }),
      });
      console.log(res);

      if (res.status === 400) {
        setError("Something went wrong!");
        setVerified(true);
      }

      if (res.status === 200) {
        toast("Mail Sent!", {
          description: "Reset mail sent successful",
        });
        router.push("/auth/login");
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
    <div className="flex w-full max-w-sm flex-col gap-6">
      <a href="/" className="flex items-center gap-2 self-center font-medium">
        <div className="flex items-center justify-center rounded-md bg-white text-primary-foreground">
          <img src="/isdn-logo.png" className="h-16 w-16" />
        </div>
      </a>
        <div className="mx-auto max-w-xl w-80 md:w-full bg-white shadow-md p-6 md:p-12 rounded-md md:rounded-none">
          <div className="sm:mx-auto">
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
              Reset password
            </h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <p className="text-sm text-red-500 text-center">{error && error}</p>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Password
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full border-0 py-1.5 pl-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[rgba(255,102,0,0.77)] sm:text-sm sm:leading-6 outline-none"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Confirm password
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    id="reNewPassword"
                    name="reNewPassword"
                    type="password"
                    required
                    onChange={(e) => setReNewPassword(e.target.value)}
                    className="block w-full border-0 py-1.5 pl-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[rgba(255,102,0,0.77)] sm:text-sm sm:leading-6 outline-none"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center bg-gray-800 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-gray-700"
                  disabled={isLoading || error.length > 0}
                >
                  {isLoading ? (
                    <>
                      <CgSpinner
                        className="animate-spin h-5 w-5 mr-3 ..."
                        viewBox="0 0 24 24"
                      />
                      Processing...
                    </>
                  ) : (
                    "Submit"
                  )}
                </button>
              </div>
            </form>

            <p className="mt-10 text-center text-sm text-gray-500">
              Return to{" "}
              <Link
                href="/"
                className="font-semibold leading-6 text-black hover:text-gray-700"
              >
                Home page
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPage;
