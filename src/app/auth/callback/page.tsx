"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import supabase from "@/lib/supabase";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleRedirect = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        console.error("User fetch error:", error);
        router.push("/login");
        return;
      }

      // Check if profile already exists
      const { data: existingProfile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (!existingProfile) {
        // Insert into profiles table
        const { error: insertError } = await supabase.from("profiles").insert({
          id: user.id,
          email: user.email,
          // Add default values if needed (e.g., name: user.user_metadata.full_name)
        });

        if (insertError) {
          console.error("Failed to insert profile:", insertError);
        }
      }

      // Get the stored previous route
      let redirectTo = "/dashboard"; // default redirect

      if (typeof window !== "undefined") {
        const previousRoute = localStorage.getItem("previousRoute");
        console.log("Previous Route:", previousRoute);
        if (
          previousRoute &&
          !["/login", "/register", "/auth/callback"].includes(previousRoute)
        ) {
          redirectTo = previousRoute;
          // Clear the stored route after using it
          localStorage.removeItem("previousRoute");
        }
      }

      // Redirect to the appropriate page
      router.push(redirectTo);
    };

    handleRedirect();
  }, [router]);

  return <p>Redirecting...</p>;
}
