"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Let's Connect
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Let's build something purposeful together. Reach out to
              learn how Mphasis Ventures can support your journey toward
              meaningful growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Left - Contact Form */}
            <Card className="p-8 bg-white">
              <h2 className="text-2xl font-bold mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium mb-2"
                  >
                    Company
                  </label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="w-full"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or inquiry..."
                    className="w-full min-h-[150px]"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gradient-indigo text-white"
                >
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Right - Contact Info Cards */}
            <div className="space-y-6">
              <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg gradient-indigo flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email Us</h3>
                    <a
                      href="mailto:info@mphasisventures.com"
                      className="text-indigo-600 hover:underline"
                    >
                      info@mphasisventures.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Call Us</h3>
                    <a
                      href="tel:+61xxxxxxxxx"
                      className="text-purple-600 hover:underline"
                    >
                      +61 xxx xxxx xxx
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Visit Us</h3>
                    <p className="text-gray-600">
                      Perth, Western Australia
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 gradient-indigo text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-indigo-100 mb-6">
                  Whether you need business support, engineering
                  expertise, or innovative software solutions, we're
                  here to help you succeed.
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span>Usually responds within 24 hours</span>
                </div>
              </Card>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-indigo-50">
        <div className="container mx-auto px-4">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-8 md:p-12  max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
               
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Stay Connected
              </h3>
              <p className="text-xl  mb-8 max-w-2xl mx-auto">
                Subscribe to our newsletter for the latest updates,
                insights, and exclusive content
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="bg-white/20 border-white/30  placeholder:text-white/60 focus:border-white h-12"
                />
                <Button className="bg-white text-indigo-600 hover:bg-gray-100 h-12 px-8 font-semibold">
                  Subscribe
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
      </section>
    </div>
  );
}