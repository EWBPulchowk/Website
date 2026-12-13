import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import * as Avatar from "@radix-ui/react-avatar";
import pastData from "@/data/past_executives.json";

export const metadata = { title: "Past Executives | EWB Pulchowk" };

export default function PastExecutivesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 font-medium mb-6 text-sm">
            Engineers Without Borders
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Our Past <span className="text-blue-600">Executives</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            The people who led EWB Pulchowk in previous years.
          </p>

          {/* Year shortcuts */}
          <div className="flex flex-wrap justify-center gap-3">
            {pastData.years.map((y) => (
              <a
                key={y.slug}
                href={`#${y.slug}`}
                className="px-5 py-2 rounded-full border border-blue-200 bg-white text-blue-700 font-semibold hover:bg-blue-600 hover:text-white transition-colors"
              >
                {y.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* One section per year */}
      {pastData.years.map((y, i) => (
        <section
          key={y.slug}
          id={y.slug}
          className={`py-16 px-6 scroll-mt-20 ${i % 2 === 0 ? "bg-white" : ""}`}
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                {y.label} Executive Committee
              </h2>
              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-blue-600" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {y.members.map((m, idx) => (
                <Card key={idx} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <Avatar.Root className="w-28 h-28 mx-auto mb-4 inline-flex items-center justify-center overflow-hidden rounded-full bg-blue-100">
                      {m.image && (
                        <Avatar.Image
                          src={m.image}
                          alt={m.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <Avatar.Fallback
                        className="w-full h-full flex items-center justify-center text-lg font-semibold bg-blue-100 text-blue-600"
                        delayMs={m.image ? 600 : 0}
                      >
                        {m.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </Avatar.Fallback>
                    </Avatar.Root>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{m.name}</h3>
                    <p className="text-blue-600 font-medium">{m.position}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      <div className="py-12 text-center">
        <Link
          href="/about"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Current Team
        </Link>
      </div>
    </div>
  );
}