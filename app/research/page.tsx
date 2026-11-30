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
        These days, most of my time goes into two research projects: laser cooling and trapping
        ytterbium atoms for an optical atomic clock, and building a quantum magnetometer out of
        diamond on a single circuit board. Both have pushed me way outside of what I learned in
        class, and I've had a lot of fun with them. Here's what I've been up to.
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
        My biggest project right now is in the Braverman group at UofT, where we're building a three-photon optical atomic clock out of neutral
        ytterbium-174. Before you can build a clock out of atoms though, you have to catch them.
        The first stage is a magneto-optical trap (MOT): six beams of 399 nm laser light and a pair
        of magnetic coils that work together to slow down a beam of hot ytterbium atoms coming out of
        an oven and hold them in a tiny cloud at the centre of a vacuum chamber, cooled to under a
        millikelvin.
        </p>
        <p className="mb-4">
        I've worked on a lot of the pieces of this: characterizing the 399 nm cooling laser and
        writing the software that locks its frequency, designing the cooling beam optics, and
        designing and characterizing the MOT coils. Most of my summer (and my ROP thesis) went into
        simulating the whole experiment end to end, starting from the vapour pressure in the oven, through
        a Monte Carlo simulation of the 81-channel nozzle, and into the trap, including the magnetic field and laser cooling.
        This simulation let us test 1000s of MOT configurations to optimize the geometry of the nozzle,
        the optical power and detuning of the MOT beams, and the current through the anti-Helmholtz coils. This means 8 hours of simulation 
        can save hundreds of hours of lab work.
        </p>
        <div className="figure-pair">
          <div className="project-gradient-border" style={{ flex: 1.286 }}>
            <img
              className="img_center"
              src="/images/yb_spectroscopy.png" width={1350} height={1050} loading="lazy" decoding="async"
              alt="Spectroscopy of the ytterbium atom beam showing the different isotope lines"
            />
          </div>
          <div className="project-gradient-border" style={{ flex: 1.031 }}>
            <img
              className="img_center"
              src="/images/yb_fluorescence.jpg" width={1200} height={1164} loading="lazy" decoding="async"
              alt="Violet fluorescence from ytterbium atoms seen through a vacuum chamber viewport"
            />
          </div>
        </div>
        <p className="mb-4">
        On the left is spectroscopy of our atom beam: as we sweep the laser's frequency, each bright
        stripe is a different isotope of ytterbium lighting up (the frequency axis shows the 798 nm seed laser, before it gets frequency-doubled to 399 nm). On the right is the real thing: the violet glow
        of ytterbium atoms fluorescing in our 399 nm laser light.
        </p>
        <p className="mb-4">
        Spectroscopy like this is how we tested the model: the measured Doppler shift across our actual atom beam
        matches my simulation to within 6%, and the Doppler broadening matches to within 2%.
        </p>
        <div className="project-image-container wide">
          <div className="project-gradient-border">
            <img
              className="img_center"
              src="/images/doppler_validation.png" width={1260} height={700} loading="lazy" decoding="async"
              alt="Simulated Doppler shift and broadening across the atom beam compared to measured spectroscopy"
            />
          </div>
        </div>
        <p className="mb-10">
        Here's that comparison at a plane 90 mm from the nozzle, with my simulation in blue and the
        measured spectroscopy in purple. On the left is the Doppler shift across the beam (6.85 vs
        6.45 MHz/mm), and on the right is how much the line broadens as you move off-centre
        (2.80 vs 2.75 MHz/mm).
        </p>
        <div className="project-image-container wide">
          <div className="project-gradient-border">
            <img
              className="img_center"
              src="/images/mot_capture_map.png" width={2025} height={1650} loading="lazy" decoding="async"
              alt="Simulated atom-beam cross-section and MOT capture map at the trap"
            />
          </div>
        </div>
        <p className="mb-10">
        Here you can see the simulated atom beam as it reaches the trap, 344 mm from the nozzle.
        Panel (a) is the atomic flux distribution, (b) is the fraction of those atoms the simulated MOT actually catches at
        each point, and (c) is the capture map weighted by the flux distribution.
        Panel (d) is the capture velocity across the beam. To the best of my knowledge, this is (as of 2026) the only spatially resolved simulation of Magneto-Optical Trap loading for ytterbium.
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
        More recently, I've started simulating the group's next project: an opto-optical trap (OOT).
        The idea is to get rid of the MOT coils entirely. A MOT works because the magnetic field
        gradient shifts the atoms' energy levels by an amount that depends on their position. In an OOT,
        a set of detuned "shift beams" at 1077 nm do the same job with light instead, using the AC
        Stark shift. The shift beams move the atoms' energy levels by a position-dependent amount,
        which to the atom acts just like the quadrupole field from a pair of MOT coils, while the
        same cooling beams handle the actual trapping.
        </p>
        <p className="mb-4">
        So why bother? Coils for magnetic fields are cumbersome. Real coils take a long time to turn off,
        and a clock can't make its measurement until the field is gone. Shift beams can be switched off with
        an acousto-optic modulator in about 100 ns, which is far faster than even the best coils. It's
        also much more scalable: an array of MOTs would need a complex system of coils for the magnetic field,
         but an array of OOTs only needs more light, which makes scaling these systems much easier for applications like
         neutral atom qubits in quantum computers. You can read more in our
        group's <a className="text-[#75FAF6]" target="_blank" rel="noopener noreferrer" href="https://meetings-archive.aps.org/damop/2026/b08/10/">DAMOP 2026 abstract</a>.
        </p>
        <div className="project-image-container wide">
          <div className="project-gradient-border">
            <img
              className="img_center"
              src="/images/oot_effective_field.png" width={2850} height={870} loading="lazy" decoding="async"
              alt="Effective magnetic field of the OOT shift beams"
            />
          </div>
        </div>
        <p className="mb-4">
        This is the effective field of the shift beams at our current design point. From left to right: a top-down view of the trap, the
        vertical plane containing the atom beam, and line cuts through the trap centre. This allowed me to fully simulate the Opto-Optical Trapping
        of ytterbium, which you can see below.
        </p>
        <div className="project-image-container wide">
          <div className="project-gradient-border">
            <img
              className="img_center"
              src="/images/oot_design_scan.png" width={2250} height={1725} loading="lazy" decoding="async"
              alt="OOT shift-beam design scan over power and waist"
            />
          </div>
        </div>
        <p className="mb-10">
        Efficiently simulating the Opto-Optical Trapping of ytterbium atoms is a big part of my research.
        The benefit of this simulation is that we can search through 1000s of trap configurations to find an 
        optimal setup before even aligning any optics.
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
            <p className="font-semibold">Ytterbium-174 Magneto-Optical and Opto-Optical Trapping</p>
            <p className="text-neutral-400">SPIE Photonics West, Quantum West · San Francisco · February 2027</p>
          </li>
        </ul>
        <h3 className="mb-4 text-xl font-bold">Past</h3>
        <ul className="mb-10 space-y-5">
          <li>
            <p className="font-semibold">Spatially Resolved Simulation of an Ytterbium-174 Magneto-Optical Trap</p>
            <p className="text-neutral-400">TUCAN (Toronto Ultra-Cold Atom Network)</p>
          </li>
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
