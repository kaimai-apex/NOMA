"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

interface ProfileForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { register, handleSubmit, reset } = useForm<ProfileForm>();

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      reset({
        firstName: profile?.first_name || "",
        lastName: profile?.last_name || "",
        email: profile?.email || user.email || "",
        phone: profile?.phone || "",
        country: profile?.country || "",
      });
    }
    loadProfile();
  }, [reset]);

  async function onSubmit(data: ProfileForm) {
    setLoading(true);
    setMessage("");
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("profiles").upsert({
      id: user.id,
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone,
      country: data.country,
    });

    setMessage("Profile updated successfully.");
    setLoading(false);
  }

  async function handlePasswordChange() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email) return;

    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `${window.location.origin}/account/profile`,
    });

    setMessage(error ? error.message : "Password reset email sent.");
  }

  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-xl px-4 lg:px-8">
        <Link href="/account" className="text-sm text-forest hover:underline">← Back to bookings</Link>
        <h1 className="mt-4 font-serif text-3xl">Edit Profile</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4 rounded-xl bg-white p-8 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" {...register("firstName")} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" {...register("lastName")} className="mt-1" />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} className="mt-1" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" {...register("phone")} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input id="country" {...register("country")} className="mt-1" />
            </div>
          </div>
          <Button type="submit" variant="earth" disabled={loading}>
            {loading ? "Saving..." : "Save Profile"}
          </Button>
          {message && <p className="text-sm text-forest">{message}</p>}
        </form>

        <div className="mt-8 rounded-xl bg-white p-8 shadow-sm">
          <h2 className="font-serif text-xl">Change Password</h2>
          <p className="mt-2 text-sm text-slate">We&apos;ll send a reset link to your email.</p>
          <Button variant="outline" className="mt-4" onClick={handlePasswordChange}>
            Send Reset Email
          </Button>
        </div>
      </div>
    </div>
  );
}
