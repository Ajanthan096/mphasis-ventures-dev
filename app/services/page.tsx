import { Card } from "@/components/ui/card";
import {
  Briefcase,
  Wrench,
  Code,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions designed to empower your
              organization and drive meaningful impact
            </p>
          </div>

          {/* Three Service Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Business Support */}
            <Card className="p-8 bg-white hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 rounded-xl gradient-indigo flex items-center justify-center mb-6">
                <Briefcase className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                Business Support
              </h2>
              <p className="text-gray-600 mb-6">
                We simplify your operations so you can focus on strategy
                and growth.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Accounting and bookkeeping
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Payroll and compliance management
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Virtual assistance and BPO support
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Data processing and administration
                  </span>
                </li>
              </ul>
            </Card>

            {/* Engineering Support */}
            <Card className="p-8 bg-white hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center mb-6">
                <Wrench className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                Engineering Support
              </h2>
              <p className="text-gray-600 mb-6">
                Our engineers deliver expert onsite and remote support,
                ensuring your technical projects run efficiently.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Installation, maintenance, and troubleshooting
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    CAD and design support
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Systems integration
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Technical documentation
                  </span>
                </li>
              </ul>
            </Card>

            {/* Software Development */}
            <Card className="p-8 bg-white hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center mb-6">
                <Code className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                Software Development
              </h2>
              <p className="text-gray-600 mb-6">
                We develop intelligent, human-centered technology
                solutions that drive efficiency and transformation.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Web and mobile app development
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Process automation and digitalization
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    Artificial Intelligence and analytics
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="text-green-600 flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-700">
                    System integration and custom platforms
                  </span>
                </li>
              </ul>
            </Card>
          </div>

          {/* How We Engage */}
          <Card className="p-12 bg-white max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">
              How We Engage
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-indigo-600">
                    1
                  </span>
                </div>
                <h3 className="font-bold mb-2">Listen</h3>
                <p className="text-sm text-gray-600">
                  Understand your needs and challenges
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">
                    2
                  </span>
                </div>
                <h3 className="font-bold mb-2">Design</h3>
                <p className="text-sm text-gray-600">
                  Craft tailored solutions
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-pink-600">
                    3
                  </span>
                </div>
                <h3 className="font-bold mb-2">Deliver</h3>
                <p className="text-sm text-gray-600">
                  Execute with excellence
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-rose-600">
                    4
                  </span>
                </div>
                <h3 className="font-bold mb-2">Support</h3>
                <p className="text-sm text-gray-600">
                  Ongoing partnership
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}