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
            Komach’s story began in 1994, in a small workshop in Wadi Chahrour. Gihad Abi Rached had started a curtain business, and in those early days, his father and mother were there to help him find his feet. His mother helped with the sewing, her work becoming part of the curtains that first left the workshop.
          </p>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
            This was before the business began to grow, when Komach was still taking shape. Alongside the work of getting started was the quiet help of his parents. Their part in those first years remains part of the story, even as the small workshop grew into the business it is today.
          </p>
          <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed">
            Since then, Komach has made curtains for more than fifteen thousand homes in Lebanon and abroad. But its beginnings are still in that workshop in Wadi Chahrour, with Gihad getting started and his parents beside him.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
