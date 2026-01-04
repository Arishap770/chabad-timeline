'use client';

export function TimelineIntro() {
  return (
    <section className="hidden md:block absolute top-20 left-0 right-0 z-0 pointer-events-none">
      <div className="max-w-7xl mx-auto px-6 py-8 text-center text-foreground/40 text-sm">
        <h1 className="text-3xl font-bold mb-3 text-foreground/60">
          Chabad Timeline: 280 Years of Chabad History
        </h1>
        <p className="max-w-3xl mx-auto leading-relaxed">
          Explore the complete Chabad history and Lubavitch history from 1745 to today. 
          Discover the seven Chabad Rebbeim and their profound impact on the Chabad movement. 
          Each Rebbe biography reveals the development of Chabad philosophy and its global influence.
        </p>
      </div>
    </section>
  );
}
