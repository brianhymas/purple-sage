import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-sage-200 bg-sage-900 text-sage-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-4">
            <Image
              src="/brand/logo.png"
              alt="Purple Sage Golf Course"
              width={248}
              height={200}
              className="h-16 w-auto brightness-110 contrast-110"
            />
            <div>
              <p className="font-semibold text-cream">Purple Sage Golf Course</p>
              <p className="text-sm text-sage-300">The Treasure of the Valley</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm text-sage-200/90 leading-relaxed">
            An 18-hole municipal course in Caldwell, Idaho. Past host of the Idaho
            State Open & Amateur. Consistently conditioned, approachable rates,
            and a friendly 19th Hole waiting when you finish.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-cream">
            Visit
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-sage-300" />
              <span>
                15192 Purple Sage Rd
                <br />
                Caldwell, ID 83607
              </span>
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 mt-0.5 text-sage-300" />
              <a href="tel:+12084592223" className="hover:text-cream">
                (208) 459-2223
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 shrink-0 mt-0.5 text-sage-300" />
              <a
                href="mailto:info@purplesagegolfcourse.com"
                className="hover:text-cream"
              >
                info@purplesagegolfcourse.com
              </a>
            </li>
            <li className="flex gap-2">
              <Clock className="h-4 w-4 shrink-0 mt-0.5 text-sage-300" />
              <span>Open daily · dawn to dusk (seasonal)</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-cream">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/tee-times" className="hover:text-cream">
                Book a Tee Time
              </Link>
            </li>
            <li>
              <Link href="/rates" className="hover:text-cream">
                Rates & Punch Cards
              </Link>
            </li>
            <li>
              <Link href="/course" className="hover:text-cream">
                Course & Scorecard
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-cream">
                Events & Tournaments
              </Link>
            </li>
            <li>
              <Link href="/instruction" className="hover:text-cream">
                Instruction
              </Link>
            </li>
            <li>
              <Link href="/nineteenth-hole" className="hover:text-cream">
                19th Hole
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-cream">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sage-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-sage-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Purple Sage Golf Course. All rights reserved.</p>
          <p>Prototype rebuild · data and imagery are illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
