import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Mail,
  Instagram,
  MessageCircle,
  Trophy,
  Briefcase,
  Youtube,
} from "lucide-react";
import ContactForm from "@/components/contact-form";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#070809] text-[#F5F5F5]">
      <Navbar />

      <section className="border-b border-white/10 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#D5182A] sm:text-sm">
            Get In Touch
          </p>

          <h1 className="text-4xl font-black uppercase leading-[0.92] sm:text-6xl lg:text-7xl">
            Contact Lunaris Esports
          </h1>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-black uppercase sm:text-3xl">
                Business Inquiries
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/72 sm:text-base sm:leading-8">
                For Sponsorships, Brand Collaborations, Tournament Activations,
                Media Opportunities, And Esports Partnerships, Contact Lunaris
                Directly Through The Details Below.
              </p>
            </div>

            <div className="space-y-5 border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 text-[#D5182A]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
                    Partnership Email
                  </p>
                  <a
                    href="mailto:partnership@lunarisesports.com"
                    className="mt-2 block break-all text-sm font-semibold text-white transition hover:text-[#D5182A] sm:text-base"
                  >
                    partnership@lunarisesports.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-[#D5182A]">
                  <Briefcase size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
                    Main Topics
                  </p>
                  <p className="mt-2 text-sm leading-7 text-white/75 sm:text-base">
                    Sponsorships, Creator Campaigns, Tournament Opportunities,
                    Brand Activations, And Strategic Partnerships.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 text-[#D5182A]">
                  <Trophy size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
                    Esports & Events
                  </p>
                  <p className="mt-2 text-sm leading-7 text-white/75 sm:text-base">
                    Team Invitations, Tournament Participation, Competitive
                    Opportunities, And Gaming Events.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-black uppercase sm:text-3xl">
                Social Channels
              </h3>

              <div className="mt-6 space-y-4">
                <a
                  href="https://www.instagram.com/lunaris.esports"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 text-sm text-white/80 transition hover:text-[#D5182A] sm:text-base"
                >
                  <Instagram size={18} className="text-[#D5182A]" />
                  <span>Instagram: @lunaris.esports</span>
                </a>

                <a
                  href="https://discord.com/invite/lunaris-esports"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 text-sm text-white/80 transition hover:text-[#D5182A] sm:text-base"
                >
                  <MessageCircle size={18} className="text-[#D5182A]" />
                  <span>Discord: lunaris-esports</span>
                </a>

                <a
                  href="https://x.com/Lunaris_Esports"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 text-sm text-white/80 transition hover:text-[#D5182A] sm:text-base"
                >
                  <span className="w-[18px] text-center text-sm font-bold text-[#D5182A]">
                    X
                  </span>
                  <span>X: @Lunaris_Esports</span>
                </a>

                <a
                  href="https://www.youtube.com/@LUNARIS.Esport"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 text-sm text-white/80 transition hover:text-[#D5182A] sm:text-base"
                >
                  <Youtube size={18} className="text-[#D5182A]" />
                  <span>YouTube: @LUNARIS.Esport</span>
                </a>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}