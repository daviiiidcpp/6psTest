"use client";
import { useHandleSignInCallback } from "@logto/react";
import { useRouter } from "next/navigation";

export default function Callback() {
  const router = useRouter();
  const { isLoading } = useHandleSignInCallback(() => {
    router.replace("/Library");
  });

  // Show styled loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center overflow-hidden">
        {/* Animated background circles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-4000"></div>
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center space-y-8">
          {/* Animated logo/icon */}
          <div className="relative mx-auto w-24 h-24">
            {/* Outer spinning ring */}
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-500 border-r-purple-500 animate-spin"></div>
            {/* Middle spinning ring */}
            <div
              className="absolute inset-2 rounded-full border-4 border-transparent border-t-purple-500 border-r-pink-500 animate-spin animation-delay-500"
              style={{ animationDirection: "reverse" }}
            ></div>
            {/* Inner pulsing circle */}
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 animate-pulse"></div>
            {/* Center dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
            </div>
          </div>

          {/* Text with fade animation */}
          <div className="space-y-2 animate-pulse">
            <p className="text-2xl font-bold text-slate-800">Signing you in</p>
            <p className="text-sm text-slate-600">Please wait a moment...</p>
          </div>

          {/* Progress dots */}
          <div className="flex gap-2 justify-center">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce animation-delay-200"></div>
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce animation-delay-400"></div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
