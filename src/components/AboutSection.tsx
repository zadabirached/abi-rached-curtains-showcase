const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
            A family business, built on trust
          </h2>
          <div className="w-12 h-px bg-accent mx-auto mb-8" />
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
            Komach began in 1994 as a small workshop in Wadi Chahrour, founded by Gihad Abi Rached alongside his father and mother, who were there from the first day and helped run it — his mother sat at the sewing machine herself, stitching many of the early curtains by hand. What began as a family effort around fabric and finish has grown into a trusted name across the country. For over thirty years, the workshop has worked with homeowners, architects, and interior designers, always hands-on and always attentive.
          </p>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
            The work is still done the way it should be: a visit to the home, exact measurements, preferences discussed in person, and every panel checked until it hangs exactly right. Cutting, sewing, finishing, and installation all happen in the same workshop.
          </p>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed">
            Over fifteen thousand homes across Lebanon and abroad carry the workshop's work. Each one is different, and that is the point — no one-size-fits-all, one client at a time.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-2xl mx-auto text-center">
          {[
            { number: "30+", label: "Years of Experience" },
            { number: "15,000+", label: "Homes Completed" },
            { number: "100%", label: "Custom Work" },
            { number: "1", label: "Family, One Standard" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-2xl md:text-3xl text-foreground">{stat.number}</p>
              <p className="font-sans text-xs uppercase tracking-wider text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
