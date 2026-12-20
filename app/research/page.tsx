import Link from 'next/link'

export default function ResearchPage() {
    return (
      <section>
        <div id="research_page">
        <main className="relative z-10 px-12 pt-[55vh] pb-20 max-w-4xl lg:max-w-5xl xl:max-w-6xl">
        </main>
        </div>
        <h2 className="mb-6 text-2xl font-bold text-[#75faf6]">
            About This Page
        </h2>
        <p className="mb-4">
        This is an unsupervised machine learning model I've written from scratch running directly in your browser.
        Every matrix operation has been optimized to run in the TypeScript file,
        100% on your computer. The model only sees where your mouse was 5 seconds ago (if on mobile, the last place you've tapped)
        and calculates its best prediction (in <span className="text-[#75FAF6]">blue</span>) of where your mouse currently is (in white).
        </p>
        <p className="mb-4">
        The background is actually a direct projection of the bias matrix that runs
        the majority of the program's functionality. Look at how the entries change over time!
        </p>
        <p className="mb-10">
        Try moving your mouse in a regular pattern and see how the prediction model adapts.
        </p>

        <h1 className="mb-6 text-5xl font-semibold tracking-tighter">
        Research
        </h1>
        <p className="mb-10">
        These days most of my time goes into two research projects, trapping ytterbium atoms for an optical
        atomic clock and building a diamond quantum magnetometer on a single circuit board. Here's what I've
        been up to.
        </p>

        <div className="projects-nav">
          <a href="#mot-research" className="project-nav-item">
            <span>Magneto-Optical Trapping of Ytterbium-174</span>
          </a>
          <a href="#oot-research" className="project-nav-item">
            <span>Opto-Optical Trapping with the AC Stark Shift</span>
          </a>
          <a href="#nv-research" className="project-nav-item">
            <span>Single-Board NV Diamond Magnetometer</span>
          </a>
          <a href="#publications" className="project-nav-item">
            <span>Publications &amp; Talks</span>
          </a>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Yb-174 MOT                                                          */}
        {/* ------------------------------------------------------------------ */}
        <div id="mot-research">
        <h2 className="mb-2 text-2xl font-bold text-[#75faf6]">
            Magneto-Optical Trapping of Ytterbium-174
        </h2>
        <p className="mb-6 text-neutral-400">
            Braverman Group, University of Toronto
        </p>
        <p className="mb-4">
        My biggest project right now is in the Braverman group at UofT, where we're building an optical
        atomic clock out of ytterbium-174. This requires cooling atoms to near absolute zero and trapping them. That's what a magneto-optical trap (MOT) does. Six 399 nm laser beams and a magnetic
        field slow down hot atoms from an oven and hold them in a tiny cloud colder than a millikelvin.
        </p>
        <div className="figure-pair">
          <div className="project-gradient-border" style={{ flex: 1 }}>
            <img
              className="img_center"
              src="/images/yb_mot.webp" width={1000} height={1000} loading="lazy" decoding="async"
              alt="Glowing cloud of trapped ytterbium-174 atoms seen through a vacuum chamber viewport"
            />
          </div>
          <div className="project-gradient-border" style={{ flex: 1.381 }}>
            <img
              className="img_center"
              src="/images/mot_optics.webp" width={1400} height={1014} loading="lazy" decoding="async"
              alt="399 nm MOT optics on the optical table, with a beam splitter cube glowing green"
            />
          </div>
        </div>
        <p className="mb-4">
        On the left is our MOT, the little violet dot in the middle of the vacuum chamber. That dot is
        roughly 10<sup>8</sup> ytterbium atoms! On the right are some of the optics that create the MOT beams. Notice
        the beam splitter cube glowing green, the 399 nm light is energetic enough to make the glass itself
        fluoresce.
        </p>
        <p className="mb-10">
        I've worked on a lot of the pieces here, from locking the 399 nm laser to designing the cooling
        optics and MOT coils. I also wrote a simulation of the whole experiment, from the oven into the trap,
        that matches our real atom beam to within a few percent. That lets us test thousands of trap designs
        on a computer instead of on the optical table.
        </p>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* OOT                                                                 */}
        {/* ------------------------------------------------------------------ */}
        <div id="oot-research">
        <h2 className="mb-2 text-2xl font-bold text-[#75faf6]">
            Opto-Optical Trapping with the AC Stark Shift
        </h2>
        <p className="mb-6 text-neutral-400">
            Braverman Group, University of Toronto
        </p>
        <p className="mb-4">
        The group's next big step (and the part I'm most excited about) is an opto-optical trap, or OOT.
        In a MOT, the magnetic field shifts the atoms' energy levels depending on where they are, which is
        what lets the lasers push them back to the centre. An OOT does the same thing with light instead.
        1077 nm "shift beams" move the energy levels through the AC Stark shift, which to the atoms looks
        just like a magnetic field.
        </p>
        <p className="mb-4">
        Why OOT? Magnetic coils take a while to turn off, and a clock can't measure until the field is gone,
        but light switches off in a fraction of a microsecond. It also scales way better, since an array of
        OOTs just needs more light instead of a mess of coils. You can read more in our
        group's <a className="text-[#75FAF6]" target="_blank" rel="noopener noreferrer" href="https://meetings-archive.aps.org/damop/2026/b08/10/">DAMOP 2026 abstract</a>.
        </p>
        <div className="project-image-container wide">
          <div className="project-gradient-border">
            <img
              className="img_center"
              src="/images/oot_effective_field.webp" width={1900} height={580} loading="lazy" decoding="async"
              alt="Simulated effective magnetic field produced by the OOT shift beams"
            />
          </div>
        </div>
        <p className="mb-10">
        This is the simulated effective magnetic field from our shift beams, made entirely out of light.
        Simulations like this let us search through trap designs before we align a single optic.
        </p>
        <p className="mb-4">
        To build an OOT, you need to know exactly where the transition you're shifting off of is. For us
        that's ytterbium's 6s6p <sup>1</sup>P<sub>1</sub> → 6s7s <sup>1</sup>S<sub>0</sub> line near
        1077 nm, and as far as we can tell nobody had precisely measured it. So we measured it ourselves
        using the MOT as the sensor. A 1077 nm probe beam changes the the effective magnetic field and pushes the cloud one way below resonance and the
        other way above it.
        </p>
        <div className="project-image-container">
          <div className="project-gradient-border">
            <video
              className="img_center"
              style={{ display: 'block' }}
              src="/images/oot_scan.mp4" poster="/images/oot_scan_poster.webp"
              width={516} height={420} autoPlay loop muted playsInline preload="metadata"
              aria-label="Camera footage of the MOT shifting as the 1077 nm probe frequency is scanned"
            />
          </div>
        </div>
        <p className="mb-4">
        This is the MOT on our camera (colorized) as the probe scans across the transition. The whole frame
        is only about 2 mm across, so you're watching a cloud of atoms get pushed a fraction of a millimetre
        by nothing but light.
        </p>
        <p className="mb-4">
        This measurement is the part I built. I set up the probe beam and its frequency scan, and locked the
        laser to a Fabry–Pérot cavity to get the sub-MHz frequency stability we needed to pin down the
        centre of the line.
        </p>
        <div className="project-image-container">
          <div className="project-gradient-border">
            <img
              className="img_center"
              src="/images/oot_shift_plot.webp" width={1204} height={1118} loading="lazy" decoding="async"
              alt="MOT centre displacement versus 1077 nm probe frequency, with fit"
            />
          </div>
        </div>
        <p className="mb-10">
        Here's how far the MOT's centre moves as we scan the probe frequency. The fit (blue) is the light
        shift (green) plus a smaller on resonance pattern from MOT fluorescence suppression, and the bottom panels are
        residuals and a slow drift we subtract out. The dotted
        line marks the transition at <span className="text-[#75FAF6]">278,281,195 MHz</span>, which to the
        best of our knowledge is the first precise measurement of this line. I'll be presenting it at SPIE
        Photonics West this February!
        </p>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* NV magnetometer                                                     */}
        {/* ------------------------------------------------------------------ */}
        <div id="nv-research">
        <h2 className="mb-2 text-2xl font-bold text-[#75faf6]">
            Single-Board NV Diamond Magnetometer
        </h2>
        <p className="mb-6 text-neutral-400">
            University of Toronto Quantum Computing Club
        </p>
        <p className="mb-4">
        My other research project is with the UofT Quantum Computing Club, where I'm on a team
        building a nitrogen-vacancy (NV) diamond magnetometer. NV centres are tiny defects in a
        diamond's crystal lattice whose spin states you can read out with a laser at room
        temperature. Because they point along four different crystal axes, a single diamond can
        measure both the strength and the direction of a magnetic field. The drawback is that most NV
        vector magnetometers today are built from bulky, multi-board, lab-grade equipment.
        </p>
        <p className="mb-4">
        Our goal is to fit the whole thing (laser excitation, microwave generation and delivery,
        the bias magnetic field, photodetection, and control) onto one planar PCB using
        off-the-shelf parts and an open-source design. We used electromagnetic simulations (on Ansys) to pick a
        microstrip ring antenna for driving the NV spins, co-designed with its on-board impedance
        matching, and we'll be characterizing the finished board with optically detected magnetic
        resonance (ODMR) and full three-axis field reconstruction. We'll be presenting this at SPIE
        Quantum West this February, with a paper on the way. Coming from atomic physics, this has
        been a great way to learn about RF design!
        </p>
        <div className="project-image-container">
          <div className="project-gradient-border">
            <img
              className="img_center"
              src="/images/nv_pcb.png" width={1686} height={1200} loading="lazy" decoding="async"
              alt="NV magnetometer PCB design"
            />
          </div>
        </div>
        <p className="mb-10">
        Here's our current PCB design for the sensor board. This first iteration aims to improve on Quantum Village's design.
        </p>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Publications & talks                                                */}
        {/* ------------------------------------------------------------------ */}
        <div id="publications">
        <h2 className="mb-6 text-2xl font-bold text-[#75faf6]">
            Publications &amp; Talks
        </h2>
        <h3 className="mb-4 text-xl font-bold">Upcoming</h3>
        <ul className="mb-8 space-y-5">
          <li>
            <p className="font-semibold">An Embedded Planar Single-Board NV Vector Magnetometer</p>
            <p className="text-neutral-400">SPIE Photonics West, Quantum West · San Francisco · February 2027</p>
            <p className="text-neutral-400">Paper in preparation</p>
          </li>
          <li>
            <p className="font-semibold">Magneto-optical trapping of neutral atoms in a light-induced magnetic field</p>
            <p className="text-neutral-400">SPIE Photonics West, Quantum West · San Francisco · February 2027</p>
          </li>
        </ul>
        <h3 className="mb-4 text-xl font-bold">Past</h3>
        <ul className="mb-10 space-y-5">
{/*        
*  <li>
*            <p className="font-semibold">Spatially Resolved Simulation of an Ytterbium-174 Magneto-Optical Trap</p>
*            <p className="text-neutral-400">TUCAN (Toronto Ultra-Cold Atom Network)</p>
*          </li>
*/}  
        <li>
            <p className="font-semibold">Spatially Resolved Simulation of an Ytterbium-174 Magneto-Optical Trap</p>
            <p className="text-neutral-400">ROP Research Poster Fair · University of Toronto</p>
          </li>
        </ul>
        </div>

        <p className="mb-10">
        Curious about the code side of things? Check out my <Link className="text-[#75FAF6]" href="/projects">projects page</Link>.
        </p>
      </section>
    );
  }
