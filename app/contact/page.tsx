import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata = { title: "Contact · Purple Sage Golf Course" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-widest text-sage-600">
        Contact
      </p>
      <h1 className="mt-2 text-4xl font-bold text-sage-900 sm:text-5xl">
        Get in Touch
      </h1>
      <p className="mt-3 max-w-2xl text-sage-700">
        Questions about tee times, events, or the course? Call the pro shop or
        send a message below.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="rounded-2xl border border-sage-200 bg-white p-6 shadow-sm">
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-sage-700 mt-0.5" />
                <div>
                  <p className="text-sm text-sage-600">Address</p>
                  <p className="font-semibold text-sage-900">
                    15192 Purple Sage Rd
                    <br />
                    Caldwell, ID 83607
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-sage-700 mt-0.5" />
                <div>
                  <p className="text-sm text-sage-600">Phone</p>
                  <a
                    href="tel:+12084592223"
                    className="font-semibold text-sage-900 hover:text-sage-700"
                  >
                    (208) 459-2223
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-sage-700 mt-0.5" />
                <div>
                  <p className="text-sm text-sage-600">Email</p>
                  <a
                    href="mailto:info@purplesagegolfcourse.com"
                    className="font-semibold text-sage-900 hover:text-sage-700"
                  >
                    info@purplesagegolfcourse.com
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-sage-700 mt-0.5" />
                <div>
                  <p className="text-sm text-sage-600">Hours</p>
                  <p className="font-semibold text-sage-900">
                    Pro Shop: Dawn – Dusk (seasonal)
                    <br />
                    19th Hole: 7 AM – 9 PM daily
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-sage-200 bg-sage-100">
            <iframe
              title="Purple Sage Golf Course map"
              src="https://www.google.com/maps?q=15192+Purple+Sage+Rd,+Caldwell,+ID+83607&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
