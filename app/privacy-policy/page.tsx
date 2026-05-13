import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock, FileText, Rocket } from "lucide-react";

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Optional Header for standalone view */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-linear-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              KEPLER <span className="font-light">LLC</span>
            </span>
          </div>

          <Link
            href="/"
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </nav>

      <section className="pt-32 pb-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <Lock className="w-8 h-8 text-indigo-500" />
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Privacy Policy
              </h1>
            </div>
            <p className="text-slate-500 text-sm mb-10 pb-6 border-b border-slate-800">
              Last Revised: May 13, 2026
            </p>

            <div className="prose prose-invert max-w-none space-y-8 text-slate-300 leading-relaxed">
              <p>
                Kepler LLC its subsidiaries and its affiliates
                (&quot;Company&quot; or &quot;we&quot;) respect the privacy of
                its users (&quot;User&quot; or &quot;You&quot;). We are
                committed to protect the User&apos;s information, be it yours or
                your child&apos;s. We believe that You have a right to know our
                practices regarding the information we may collect and use when
                You use our mobile applications such as games, and apps
                &quot;The Products&quot; and website. (The Products and website
                together is referred as the &quot;Service&quot;).
              </p>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  1. Your Consent
                </h2>
                <p>
                  By accessing and/or using the Service, You agree to the terms
                  and conditions set forth in this Privacy Policy, including to
                  the possible collection and processing of your Personal
                  Information (as defined below). Please note: if You disagree
                  to any term provided herein, You may not access or use the
                  Service.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  2. Online Use
                </h2>
                <p>
                  Kepler LLC allows the use of some features of its Service and
                  some Products offline (without internet connection). Offline
                  use of the Service and Products will preclude the collection
                  of any information pertaining to You and/or Your use of the
                  Service or Products (including, as applicable, information
                  pertaining to your child and their use) by any Third Parties
                  (defined below) and/or Kepler LLC.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  3. Information Collection
                </h2>
                <p className="mb-4">
                  Kepler LLC does not collect any information from its Users.
                  Some information may nonetheless be collected through third
                  party services used by Kepler LLC such as advertising
                  networks, push notification services or others (&quot;Third
                  Parties&quot;) and stored on such Third Parties&apos; servers.
                </p>

                <h3 className="text-lg font-semibold text-white mb-2 underline decoration-indigo-500/50 underline-offset-4">
                  Non Personal Information:
                </h3>
                <p className="mb-4">
                  Kepler LLC allows Third parties to collect non personal
                  information or non-identifiable information
                  (&quot;Non-Personal Information&quot;). To put it simply, with
                  respect to such Non Personal Information we have no idea what
                  is the identity of the User from which Third Parties have
                  collected the Non-personal Information. Non Personal
                  Information collected by Third Parties may include technical
                  information such as OS type, browser type, screen resolution,
                  language, device vendor, and general geo-location.
                </p>

                <h3 className="text-lg font-semibold text-white mb-2 underline decoration-indigo-500/50 underline-offset-4">
                  Persistent User Identifier:
                </h3>
                <p>
                  Third Parties may also collect from Users a persistent User
                  identifier strictly for internal operations of the Service
                  including serving You with contextual advertisement. Kepler
                  LLC does not allow Third Parties to collect information that
                  may identify an individual nor does it allow the collection of
                  any information of private or sensitive nature (&quot;Personal
                  Information&quot;).
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  4. Direct Marketing & Advertising
                </h2>
                <p>
                  We accept contextual advertisements from Third Party
                  advertisers. These advertisers are carefully selected to
                  provide information about products and services that we think
                  may be of interest to our Users. Note that if You click on any
                  of these advertisements, these advertisers may use cookies and
                  other web-tracking technologies to collect information. Their
                  privacy policy, not ours, will apply to any of those
                  interactions.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  5. Cookies & Local Storage
                </h2>
                <p>
                  When You access or use the Service, We may use industry-wide
                  technologies such as &quot;cookies&quot; and Flash which store
                  certain information on your device (&quot;Local
                  Storage&quot;). The cookies used by the Service are created
                  per session and do not include or gather any information about
                  You other than your session key. Most browsers allow You to
                  erase or block cookies.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  6. Information Sharing
                </h2>
                <p>
                  We may share Information only to satisfy applicable law,
                  regulation, legal process, or governmental request; to enforce
                  this Privacy Policy; to address fraud or security issues; or
                  in case of a merger or acquisition.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  7. Security
                </h2>
                <p>
                  We take a great care in maintaining the security of the
                  Service and your information through industry standard
                  technologies including encryption mechanisms. However, we
                  cannot guarantee that unauthorized access will never occur.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  8. In App Purchase (IAP)
                </h2>
                <p>
                  We provide some features or items to be bought or unlocked as
                  in game or app purchases through standard app store
                  mechanisms. We take it for granted that any IAP made by You or
                  your child is with your full knowledge and consent. The
                  company would not be responsible for any refund regarding IAP.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-4">
                  9. Changes to the Privacy Policy
                </h2>
                <p>
                  Company reserves the right to change this policy at any time.
                  Changes are effective as of the stated &quot;Last
                  Revised&quot; date. Your continued use of the Service
                  constitutes acceptance of those changes.
                </p>
              </div>

              <div className="bg-slate-950 p-6 rounded-2xl border border-indigo-500/20 mt-12">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-indigo-400" />
                  10. Questions and Feedback
                </h2>
                <p className="mb-4 text-slate-400">
                  If you have any questions concerning this Privacy Policy, You
                  are most welcome to send us an email to:
                </p>
                <a
                  href="mailto:keplertechllc00@gmail.com"
                  className="text-indigo-400 font-bold hover:text-white transition-colors text-lg"
                >
                  keplertechllc00@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Basic Footer */}
      <footer className="py-8 border-t border-slate-900 text-center text-xs text-slate-600">
        <p>
          © {new Date().getFullYear()} Kepler Technology Pvt Ltd. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
};

// Default export for the preview environment
export default PrivacyPolicy;
