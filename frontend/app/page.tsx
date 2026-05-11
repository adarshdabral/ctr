"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Leaf,
  Gift,
  Truck,
  Recycle,
  Check,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Truck,
    title: "Easy Scheduling",
    description:
      "Schedule waste pickups with a few taps. Recyclers come to your doorstep.",
  },
  {
    icon: Gift,
    title: "Earn Rewards",
    description:
      "Get points for every pickup. Redeem for eco-friendly products.",
  },
  {
    icon: Leaf,
    title: "Track Impact",
    description:
      "See exactly how much waste you recycled and CO2 you saved.",
  },
];

const steps = [
  {
    num: "1",
    title: "Schedule",
    description: "Choose waste type and time slot",
  },
  {
    num: "2",
    title: "Collect",
    description: "Verified recycler arrives",
  },
  {
    num: "3",
    title: "Earn",
    description: "Get rewarded, track impact",
  },
];

const stats = [
  { value: "50K+", label: "Users" },
  { value: "120K+", label: "Pickups" },
  { value: "890t", label: "Recycled" },
];

const benefits = [
  "Free to join",
  "Schedule in 60 seconds",
  "Earn with every pickup",
  "Track your impact",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        {/* <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground text-balance leading-[1.15]">
                  Recycle smarter.{" "}
                  <span className="text-primary">Earn rewards.</span>
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground max-w-md leading-relaxed">
                  Join thousands making a real impact. Schedule pickups, track
                  your contribution, and get rewarded for going green.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link href="/login">
                    <Button
                      size="lg"
                      className="h-11 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full sm:w-auto"
                    >
                      Start Recycling
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-11 px-6 font-medium w-full sm:w-auto"
                  >
                    Learn More
                  </Button>
                </div>
              </div>

              <div className="relative lg:pl-8">
                <Card className="border-border bg-card shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Recycle className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Dashboard Preview
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Your recycling stats
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <p className="text-xl font-semibold text-primary tabular-nums">
                          127.5 kg
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Waste Recycled
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <p className="text-xl font-semibold text-primary tabular-nums">
                          89.2 kg
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          CO2 Saved
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 p-4 rounded-lg bg-primary/10 border border-primary/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xl font-semibold text-foreground tabular-nums">
                            3,420
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Reward Points
                          </p>
                        </div>
                        <Gift className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section> */}
        <section className="relative overflow-hidden border-b border-border">

  {/* Background Glow */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
    className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"
  />

  <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15]">
          Recycle smarter.{" "}
          <span className="text-primary">Earn rewards.</span>
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground max-w-md leading-relaxed">
          Join thousands making a real impact. Schedule pickups, track
          your contribution, and get rewarded for going green.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">

          {/* CTA BUTTON */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link href="/login">
              <Button
                size="lg"
                className="h-11 px-6 bg-primary/67 text-black shadow-lg shadow-primary/40 hover:bg-primary/90"
              >
                Start Recycling
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          {/* SECONDARY BUTTON */}
          <motion.div whileHover={{ scale: 1.03 }}>
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-6 font-medium"
            >
              Learn More
            </Button>
          </motion.div>

        </div>
      </motion.div>

      {/* RIGHT CARD */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative lg:pl-8"
      >

        {/* FLOATING EFFECT */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Card className="border-border bg-card shadow-xl hover:shadow-primary/20 transition-shadow">

            <CardContent className="p-6">

              {/* HEADER */}
              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Recycle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">
                    Dashboard Preview
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Your recycling stats
                  </p>
                </div>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-2 gap-3">
                {[ "127.5 kg", "89.2 kg" ].map((value, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="p-4 rounded-lg bg-secondary/50 border border-border"
                  >
                    <p className="text-xl font-semibold text-primary">
                      {value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {i === 0 ? "Waste Recycled" : "CO2 Saved"}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* REWARD BOX */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="mt-3 p-4 rounded-lg bg-primary/10 border border-primary/30"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl font-semibold text-primary">
                      3,420
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Reward Points
                    </p>
                  </div>

                  {/* ICON POP */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.2 }}
                  >
                    <Gift className="h-6 w-6 text-primary" />
                  </motion.div>
                </div>
              </motion.div>

            </CardContent>
          </Card>
        </motion.div>

      </motion.div>

    </div>
  </div>
</section>

        {/* Features */}
        <section id="features" className="py-20 sm:py-24 border-b border-border">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-3">
                Everything you need
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                A complete platform designed to make recycling effortless.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="group border-border bg-card hover:border-primary/20 transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-base font-medium text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="py-20 sm:py-24 border-b border-border">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-3">
                How it works
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Three simple steps to start your recycling journey.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <div key={step.num} className="relative text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground text-lg font-semibold mb-4">
                    {step.num}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden sm:block absolute top-6 left-[60%] w-[80%] border-t border-dashed border-border" />
                  )}
                  <h3 className="text-base font-medium text-foreground mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section id="about" className="py-16 sm:py-20 bg-primary">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-primary-foreground mb-2">
                  Making a real difference
                </h2>
                <p className="text-primary-foreground/70 text-sm">
                  Join our growing community of eco-conscious individuals.
                </p>
              </div>
              <div className="flex gap-12 sm:gap-16">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl sm:text-4xl font-semibold text-primary-foreground tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-sm text-primary-foreground/70 mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Card className="border-border bg-card overflow-hidden">
              <CardContent className="p-8 sm:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-3">
                      Ready to start?
                    </h2>
                    <p className="text-muted-foreground mb-6 max-w-md">
                      Join Connect2Recycle today. Every pickup counts towards a
                      cleaner planet.
                    </p>
                    <Link href="/login">
                      <Button
                        size="lg"
                        className="h-11 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                      >
                        Create Free Account
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {benefits.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 p-3 rounded-lg bg-secondary/50"
                      >
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
