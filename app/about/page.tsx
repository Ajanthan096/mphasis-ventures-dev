import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Eye,
  Target,
  Heart,
  CheckCircle2,
  Users,
  Shield,
  Zap,
} from "lucide-react";
import { Background } from "@/components/background";

export default function About() {
  return (
    <div className="pt-16">
       <Background />
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
       
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              About Mphasis Ventures
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Building ventures that make a difference — where business
              success and human compassion go hand in hand
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Vision, Mission, Beliefs */}
            <div className="space-y-8">
              <Card className="p-8 bg-white">
                <Eye
                  className="text-[#E1542E] mb-4"
                  size={40}
                  strokeWidth={1.5}
                />
                <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
                <p className="text-gray-700 leading-relaxed">
                  A world where every venture, large or small, leaves a
                  lasting and heartfelt impact on people's lives.
                </p>
                <p className="text-gray-600 mt-3">
                  We see business as a force for good — a way to uplift
                  people, enhance communities, and bring lasting change
                  through conscious innovation.
                </p>
              </Card>

              <Card className="p-8 bg-white">
                <Target
                  className="text-[#E1542E] mb-4"
                  size={40}
                  strokeWidth={1.5}
                />
                <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
                <p className="text-gray-700 leading-relaxed">
                  We create products, services, and partnerships that
                  empower people, uplift communities, and nurture a
                  compassionate world.
                </p>
                <p className="text-gray-600 mt-3">
                  Through collaboration and technology, we help
                  individuals and organisations achieve their goals while
                  contributing to the greater good.
                </p>
              </Card>

              <Card className="p-8 bg-white">
                <Heart
                  className="text-[#E1542E] mb-4"
                  size={40}
                  strokeWidth={1.5}
                />
                <h2 className="text-2xl font-bold mb-3">Our Beliefs</h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-green-600 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <strong>We add value to the world.</strong>
                      <p className="text-gray-600 text-sm">
                        Every project delivers tangible, positive
                        outcomes.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-green-600 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <strong>
                        We act with compassion and integrity.
                      </strong>
                      <p className="text-gray-600 text-sm">
                        Highest ethical standards in every interaction.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-green-600 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <strong>
                        We grow with awareness and responsibility.
                      </strong>
                      <p className="text-gray-600 text-sm">
                        Balancing innovation with sustainability and
                        social impact.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-green-600 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <strong>
                        We serve to create meaningful impact.
                      </strong>
                      <p className="text-gray-600 text-sm">
                        Leaving a legacy of kindness, progress, and
                        purpose.
                      </p>
                    </div>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Right Side - Why Partner With Us */}
            <div className="lg:sticky lg:top-24">
              <Card className="p-8 gradient-indigo text-white">
                <h2 className="text-3xl font-bold mb-6">
                  Why Partner With Us?
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Users size={32} className="flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-xl mb-2">
                        Experienced Teams
                      </h3>
                      <p className="text-indigo-100">
                        Our skilled professionals bring years of
                        expertise across business, engineering, and
                        technology domains.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Shield size={32} className="flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-xl mb-2">
                        Ethical Practices
                      </h3>
                      <p className="text-indigo-100">
                        We conduct business with integrity, transparency,
                        and a commitment to doing what's right.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Zap size={32} className="flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-xl mb-2">
                        Custom Scalable Solutions
                      </h3>
                      <p className="text-indigo-100">
                        Tailored strategies that grow with your business
                        and adapt to your unique needs.
                      </p>
                    </div>
                  </div>
                </div>

                <Link href="/contact">
                  <Button
                    size="lg"
                    className="w-full mt-8 bg-white text-indigo-600 hover:bg-gray-100"
                  >
                    Start a Conversation
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}