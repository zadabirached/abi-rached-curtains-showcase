const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
            How it started
          </h2>
          <div className="w-12 h-px bg-accent mx-auto mb-8" />
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
            Gihad Abi Rached started Komach in 1994 in a small workshop in Wadi Chahrour. He built it on his own. His father and mother helped him through those first years, before the business began to grow, and his mother sat at the sewing machine herself on many of the early curtains.
          </p>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
            The work is still done the way it always was: a visit to the home, measurements taken in person, and every panel checked until it hangs right. Cutting, sewing, finishing, and installation all happen in the same workshop.
          </p>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed">
            In thirty years the workshop has furnished around fifteen thousand homes, in Lebanon and abroad. Each one was measured, cut, and sewn for the room it was going into.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
