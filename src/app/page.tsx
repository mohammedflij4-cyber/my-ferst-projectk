import Navbar from "@/components/Navbar";
import Avatar from "@/components/Avatar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        {/* Welcome / Hero Section */}
        <section
          id="الرئيسية"
          className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16 min-h-[80vh]"
        >
          <div className="order-2 md:order-1 flex-1 text-center md:text-right animate-slide-up">
            <p className="text-gold-accent font-semibold tracking-widest uppercase text-sm mb-3 opacity-90">
              أهلاً بك
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="gold-gradient">مبرمج الحاضر</span>
            </h1>
            <p className="text-gold-light/70 text-lg md:text-xl max-w-xl leading-relaxed">
              أسعى لبناء حلول تقنية أنيقة وحديثة. مرحباً بك في رحلتي في عالم
              البرمجة والإبداع.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
              <a
                href="#تواصل"
                className="px-6 py-3 bg-gold-accent/20 text-gold-accent border border-gold-accent/50 rounded-lg font-medium hover:bg-gold-accent/30 transition-colors"
              >
                تواصل معي
              </a>
              <a
                href="#عني"
                className="px-6 py-3 text-gold-light/80 hover:text-gold-accent border border-gold-light/30 rounded-lg font-medium hover:border-gold-accent/50 transition-colors"
              >
                اعرف المزيد
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex-shrink-0 animate-fade-in">
            <Avatar />
          </div>
        </section>
      </main>
    </>
  );
}
