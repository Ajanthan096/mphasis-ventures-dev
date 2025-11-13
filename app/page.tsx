import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import {
  Briefcase,
  Wrench,
  Code,
  Eye,
  Target,
  Heart,
  Cloud,
} from "lucide-react";
import { CounterSectionAlt } from "@/components/counter-section-alt";
import { CounterSection } from "@/components/counter-section";
import CloudMigration from "@/components/cloud-migration";
import { PeopleFirstIcon } from "@/components/people-first-icon";
import { InnovationIntegrityIcon } from "@/components/innovation-integrity-icon";

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute w-full h-full object-cover"
          >
            <source src="/videos/hero-background.mp4" type="video/mp4" />
            <source src="/videos/hero-background.webm" type="video/webm" />
          </video>
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-800/50 to-slate-900/60"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div className="text-[#D9B1A6]">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
                Purpose-Driven.
                <br />
                <span className="text-indigo-300">People-Focused.</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 leading-relaxed text-gray-100 drop-shadow">
                Mphasis Ventures partners with organizations to deliver
                operational excellence, engineering support, and
                intelligent software — all with a human-centred compass.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/services">
                  <Button
                    size="lg"
                    className="bg-[#E1542E] text-white hover:scale-105 transition-transform shadow-xl"
                  >
                    Explore Services
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-[#E1542E] transition-all shadow-xl backdrop-blur-sm bg-white/10"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>

              {/* Info Cards */}
              <div className="grid md:grid-cols-3 gap-4 mt-12">
                <Card className="p-4 bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all">
                  <Eye className="text-indigo-300 mb-2" size={24} />
                  <h3 className="font-semibold mb-1 text-white">
                    Vision
                  </h3>
                  <p className="text-sm text-gray-200">
                    Every venture leaves a heartfelt impact
                  </p>
                </Card>
                <Card className="p-4 bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all">
                  <Target className="text-purple-300 mb-2" size={24} />
                  <h3 className="font-semibold mb-1 text-white">
                    Mission
                  </h3>
                  <p className="text-sm text-gray-200">
                    Empower people and communities
                  </p>
                </Card>
                <Card className="p-4 bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all">
                  <Heart className="text-pink-300 mb-2" size={24} />
                  <h3 className="font-semibold mb-1 text-white">
                    Beliefs
                  </h3>
                  <p className="text-sm text-gray-200">
                    Compassion, integrity, responsibility
                  </p>
                </Card>
              </div>
            </div>

            {/* Right Side - Focus Areas Card */}

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Cloud Solutions Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-[#2e2a72]">
                Cloud migration
                <span className="text-[#E1542E]"> that matters</span>
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed">
                Want to unlock your organization's potential? Mphasis Ventures enables
                visionary companies to orchestrate seamless cloud transformations with
                intelligent architecture so they can deliver scalable solutions when it
                really matters to their customers - at the moment of service.
              </p>

              <p className="text-lg font-semibold text-gray-800">
                What does this mean for you?
              </p>

              <Link href="/cloud-assessment">
                <Button
                  size="lg"
                  className="bg-[#E1542E] text-white hover:bg-[#c74326] shadow-lg hover:shadow-xl transition-all hover:scale-105 rounded-full px-8"
                >
                  Start Your Cloud Journey
                </Button>
              </Link>
            </div>

            {/* Right Side */}
            <div className="relative h-full max-h-[600px]">
              <div className="">
                <CloudMigration />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CounterSectionAlt />
    <section className="py-10 px-6">

        <div className="mx-auto max-w-6xl space-y-10">
          {/* First Item - Image Left */}
          <div className="grid md:grid-cols-3 gap-12 items-center">
            <div className="w-full max-w-md mx-auto">
              <PeopleFirstIcon />
            </div>
            <div className="col-span-2">
              <h2 className="mb-6 text-3xl font-bold text-[#2e2a72]">People-First Philosophy</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">
                At the heart of everything we do is our commitment to putting people first.
                We believe that success comes from understanding, empowering, and caring for
                the individuals we serve.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our approach centers on building meaningful connections, fostering collaboration,
                and creating solutions that truly make a difference in people's lives.
              </p>
            </div>
          </div>

          {/* Second Item - Image Right (reversed order) */}
          <div className="grid md:grid-cols-3 gap-12 items-center">
            <div className="order-2 md:order-1 col-span-2">
              <h2 className="mb-6 text-3xl font-bold text-[#2e2a72]">Innovation with Integrity</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">
                Cutting-edge solutions delivered with transparency,
                ethics, and a commitment to sustainability.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We push boundaries while staying grounded in our values, ensuring every
                innovation serves a greater purpose and creates lasting positive impact.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto order-1 md:order-2">
              <InnovationIntegrityIcon />
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-linear-to-br from-slate-100 to-indigo-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-4xl font-bold text-[#2e2a72] mb-6">
              More than possible
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              We team with world-class partners to bring your Cloud,
              Digital Transformation, AI, IoT and other technology
              solutions to life. We can further pinpoint precise solutions
              with industry and use case-specific partners to drive your
              business forward.
            </p>
          </div>

          {/* Partner Logos */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center mb-12 max-w-6xl mx-auto">
            <div className="flex items-center justify-center p-4  hover:grayscale-0 transition-all duration-300 hover:scale-110">
              <Image
                src="/Adobe.svg"
                alt="Adobe"
                width={120}
                height={60}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center p-4  hover:grayscale-0 transition-all duration-300 hover:scale-130">
              <Image
                src="/AWS-logo.svg"
                alt="AWS"
                width={120}
                height={60}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center p-4  hover:grayscale-0 transition-all duration-300 hover:scale-130">
              <Image
                src="/google.png"
                alt="Google Cloud"
                width={140}
                height={60}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center p-4  hover:grayscale-0 transition-all duration-300 hover:scale-130">
              <Image
                src="/microsoft.svg"
                alt="Microsoft"
                width={140}
                height={60}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center p-4  hover:grayscale-0 transition-all duration-300 hover:scale-130">
              <Image
                src="/pega.svg"
                alt="Pega"
                width={120}
                height={60}
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-center p-4  hover:grayscale-0 transition-all duration-300 hover:scale-130">
              <Image
                src="/salesforce.svg"
                alt="Salesforce"
                width={140}
                height={60}
                className="object-contain"
              />
            </div>
          </div>

          {/* View All Partners Button */}
          <div className="text-center">
            <Link href="/partners">
              <Button
                size="lg"
                className="bg-[#E1542E] text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                View all partners
              </Button>
            </Link>
          </div>
        </div>
      </section>

      



      

      {/* CTA Section */}
      <section className="relative py-20 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/cta-backgroun.jpg"
            alt="CTA Background"
            fill
            className="object-cover"
            priority={false}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-linear-to-br from-slate-900/60 via-slate-800/50 to-slate-900/60"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
            Ready to Build Something Meaningful?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-indigo-100 drop-shadow">
            Let's collaborate to create solutions that empower your
            organization and make a lasting impact.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-[#E1542E] text-white"
            >
              Start the Conversation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}