'use client';

import { useEffect, useState } from 'react';

export default function ImmersiveArticle() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.55;
      const scrolled = window.scrollY;
      const progress = Math.min(scrolled / heroHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const articleBody = `I was obsessed with music discovery as a teenager growing up in the early 00s. I would sit for hours on YouTube and LimeWire finding all sorts of music. If you know anything about the early internet, the algorithms did not reign supreme; YouTube was a sprawling and chaotic directory of videos. I remember finding Utada Hikaru in 2004 and being obsessed with Exodus, a dynamic and disjointed album. As my interest in Jpop grew, it was only a hop, skip, and a jump to Kpop, and by 2007 Wonder Girls exploded with Irony. It was glossy, American, and an odd facsimile of Black culture. I was transfixed by a shaky, pixelated 480p resolution Mnet performance, as my intermittent internet connection struggled to keep up with the tightly synchronised choreography of the latest debut. And three years later, I was in Seoul riding the very first Hallyu wave, confused and hyped.

The Golden Era was a time when Kpop came into its own. It no longer was a facsimile, and yet it borrowed and appropriated. It had mastered the art of the imperfect copy, where the residue of the previous layer was a haunting shadow. Imagine turning on YouTube to see Lee Hyori, a tanned, midriff-bearing breakout pop star singing U-Go-Girl, an odd hip-hop-inspired song filmed in a comic-book-type 50s pin-up girl style. It was a collision of influence that not only heavily referenced a bygone era, it was also self-referential in its bombastic chants that sound both borrowed and of the moment. Kpop was lossy. The final work was heavy on erasure as a vehicle of production and consumption; as listeners, it was offensive at points, racist even, and dangerously perverse, and yet it was seductive for all those reasons. Kpop was attempting to buffer the edges, smooth down the sides, while learning how to master the means of production. Erasure was noise bleeding through the system; the engine was starting with unskilled machine operators—it had a destination but no route.

The time has come to make it rain. Rippling abs, synchronised thrusts, tanned skin, smooth vocals... homoerotic. Rain is the ultimate idol. Although his breakout came prior to the golden era, it was not until 2008 that he solidified his legacy with Rainism, the anthem where to this day if you hear I'm gonna be a bad boy, you know what time it is, not Se7en. Rain is an uncanny mimicry of R&B, and an accidental moment where the machine was perfectly calibrated. And yet the machine pushed further beyond its limit, experimenting with the body as a form to tame, to adjust, and to tinker with until it achieved Hyuna.

The obstacle with the body is its chance to not comply, to leak autonomy. Hyuna pulled at the seams too tight, until the ruptures were the work. A form of hypnotic attraction and revulsion, where sexuality was performed indiscriminately. Hyuna was a fantasy made real, and she sold it regardless of who, when, or where, with a sprinkling of cuteness. And then we have Sohee existing on the other end of the spectrum, where the body complied with a stilted fearfulness that hours of training could not eradicate. As the maknae, her role was simple: be cute. And yet she pushed until her timidity was on full display, quiet and unsettling, a form of presence that radiated imperfection. The body is the first form of compliance. Son Dam-bi is another machination of Kpop calibrating perfection. To this day, I have no idea what a DB Rider is, and yet I know it as the anthem of that girl, the girl you wish to be, and yet you cringe at how uncool it all is, and yet she sold it, staring into the camera, beautiful and convinced.

Prior to the golden age of Kpop, we were slowly witnessing the birth of the internet. It was, by nature, fizzy and chopped. The clarity and 8K pixel perfection we witness today were absent, and what we consumed was a form of loss in translation as the source material. What some see as cultural appropriation in Kpop is that and a form of bootleg R&D; what we witnessed was an approximation of the original.

Within Kpop, the gains were a form of cultural amnesia that violently mangled traditional dominant forms of music, such as trot and the seminal Korean ballad, in favour of a system borrowed from Japan and America. The idol system is not new, and yet this corporate structure is now so synonymous with Korean music that its Japanese origins are all but a footnote. We cannot think of Dream Academy, a corporation's wet dream of global dominance and cultural export, as anything but Korean, and yet it is not.

For many Kpop fans, 2NE1 are regarded as that girl band. Their image was literally dragged through the media as undesirable and ugly. I will never forget the leaked photo of each member without any makeup, posing for what looked like passport photos, and the heinous comments that ensued. Such an unpolished image would never exist today; through surgical erasure or better selection, 2NE1 would not make the cut, and yet they are the ultimate girl crush band. Their ability to stand as individuals, out of calibration and yet in perfect harmony, built a brand of girls-girls audacious swag and unrivalled, in-your-face talent. For better or worse, you cannot be Minzy, Dara, CL, or Bom; their jaggedness crystallised a blueprint of authenticity that would be calibrated out of existence. Authenticity was possible not as a design, but by a system finding its operators.

The Dream Academy is where the self is rendered interchangeable, operable.

As Kpop's dominance and global appeal grew, so did its forensic precision. The suits didn't just appear; they simply understood their function: audience orchestrators and idol puppeteers. No longer was imperfection a by-product of figuring it out. The machine had been greased and calibrated, leaving public displays of workshopping as a thing of the past. No longer was leakage a moment for brilliance, but rather an assortment of choice architecture. Never again would we see public workshopping, and yet we continue to look for footnotes and clues into the unique condition that birthed the golden era of Kpop.`;

  return (
    <div className="immersive-page">
      <section className="immersive-hero">
        {/* Watercolor SVG */}
        <svg
          className="watercolor-wash"
          viewBox="0 0 1200 800"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            opacity: Math.max(0.12 - scrollProgress * 0.12, 0),
          }}
          preserveAspectRatio="none"
        >
          <defs>
            <radialGradient id="watercolor" cx="50%" cy="0%">
              <stop offset="0%" stopColor="#7A9CA8" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#7A9CA8" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#7A9CA8" stopOpacity="0" />
            </radialGradient>
            <filter id="blur">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <rect width="100%" height="100%" fill="url(#watercolor)" filter="url(#blur)" />
        </svg>

        {/* Hero Title */}
        <h1
          className="hero-title"
          style={{
            opacity: Math.max(1 - scrollProgress * 1.5, 0),
          }}
        >
          Lossy Pop
        </h1>

        {/* Hero Excerpt */}
        <p
          className="hero-excerpt"
          style={{
            opacity: Math.max(0.85 - scrollProgress * 0.85, 0),
          }}
        >
          A Love Letter to Accidental Originality
        </p>
      </section>

      {/* Pixelation Band */}
      <div
        className="pixelation-band"
        style={{
          opacity: Math.max(1 - scrollProgress, 0),
        }}
      >
        <svg
          className="pixelation-svg"
          viewBox="0 0 1200 60"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="pixels" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              {/* Teal primary pixels */}
              <rect x="0" y="0" width="5" height="5" fill="#3A5F60" opacity="0.7" />
              <rect x="10" y="8" width="5" height="5" fill="#3A5F60" opacity="0.5" />
              <rect x="18" y="3" width="5" height="5" fill="#3A5F60" opacity="0.6" />
              <rect x="5" y="18" width="5" height="5" fill="#3A5F60" opacity="0.4" />
              <rect x="22" y="20" width="5" height="5" fill="#3A5F60" opacity="0.5" />
              {/* Burgundy accent pixels */}
              <rect x="25" y="10" width="4" height="4" fill="#7A3F2F" opacity="0.8" />
              <rect x="2" y="24" width="4" height="4" fill="#7A3F2F" opacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pixels)" />
        </svg>
      </div>

      {/* Article Body */}
      <article
        className="article-body"
        style={{
          opacity: Math.min(scrollProgress * 2.5, 1),
        }}
      >
        {articleBody.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>
    </div>
  );
}
