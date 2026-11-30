import InteractiveBackground from "app/components/InteractiveBackground";
import Link from 'next/link'

export default function Page() {
  return (
    <>
    <InteractiveBackground />
    <section>
    <div className="image-container">
    <div className="gradient-border">
      <img 
        className="img_center" 
        src="/images/jaden_presenting.jpg" width={2048} height={1536} decoding="async" 
        alt="Jaden Al-Aidroos presenting his ytterbium MOT poster" 
      />
    </div>
    <p className="mt-4 text-center text-sm text-neutral-400">
      Presenting my ytterbium MOT research at UofT's ROP Research Poster Fair
    </p>
  </div>
  <p className="mb-4"></p>
      <h1 className="mb-8 text-center text-5xl font-semibold tracking-tighter">
        Jaden Al-Aidroos
      </h1>
      <h2 className= "mb-6 text-2xl font-bold text-[#75faf6]">
        About me
      </h2>
      <p className="mb-4">
      Hello, I am a 3rd year university student based in Toronto and San Francisco. 
      I am currently pursuing a Bachelor of Science degree at the University of Toronto, 
      specializing in Physics with minors in Computer Science and Mathematics.</p>
      
      <p className="mb-4">
      These days, most of my time goes into research: laser cooling and trapping ytterbium atoms
      for an optical atomic clock in the Braverman group, and building a single-board Nitrogen-Vacancy
      (NV) diamond magnetometer with the UofT Quantum Computing Club. You can read about both on
      my <Link className="text-[#75FAF6]" href="/research">research page</Link>.</p>
      <p className="mb-4">
      In 2024, I competed in the US Physics Olympiad (Team USA Physics Competition), 
      placing among the top in the country for a shot at representing the United States 
      internationally. Since then, I’ve also spent my time building robots, programming in C++ and Python,
       teaching math and physics at John Polanyi Collegiate Institute, doing quantitative finance 
      research, and preparing to represent the University of Toronto in the Putnam Math Competition.</p>
      <p className="mb-10">
      I hope you enjoy this website as much as I enjoyed making it. 
      Go explore this site to see some of the things I’ve been working on!
      </p>
      <h2 className= "mb-6 text-2xl font-bold text-[#75faf6]">
        Quick Links
      </h2>
      <ul className="mb-4 list-disc list-inside ml-6 space-y-2">
        <li>Researching <Link className="text-[#75FAF6]" href="/research#mot-research">laser cooling and trapping of ytterbium</Link> for an optical atomic clock</li>
        <li>Building a <Link className="text-[#75FAF6]" href="/research#nv-research">single-board NV diamond magnetometer</Link> with the UofT Quantum Computing Club</li>
        <li>Top 100 in <a className="text-[#75FAF6]" target="_blank" rel="noopener noreferrer" href="https://www.aapt.org/physicsteam/2024/upload/2024-USAPhO-Qualifiers_v3.pdf">Team USA Physics Competition Qualifiers</a></li>
        <li>Grew up coding, proficient in Python, Java, C++ and 7 other languages</li>
        <li>Currently working on <Link className="text-[#75FAF6]" href="/projects#machine-learning-proj">Machine Learning projects</Link></li>
        <li>Recent work with <Link className="text-[#75FAF6]" href="/projects#q-computing-proj">Quantum Computing</Link></li>
        <li>Previous <Link className="text-[#75FAF6]" href="/projects#stock-analysis-proj">research in Quantitative Finance</Link></li>
      </ul>

      <p className="mb-10"></p>
      <h2 className= "mb-6 text-2xl font-bold text-[#75faf6]">
        Background in Simulation
      </h2>
      <h2 className= "mb-3 text-xl font-bold">
        This Website
      </h2>
      <p className="mb-4">
      My favourite passion projects have been physics and real-time simulations. 
      As you will see throughout this site, every page has a different interactive
       program running in the background that I've coded from scratch. I encourage you to play around with them 
       and see what interesting patterns you can achieve.
      </p>
      <h2 className= "mb-3 text-xl font-bold">
        This Page
      </h2>
        <p className="mb-4">
        Move the mouse around and see how the particle behaves (if you are on mobile, 
        tap to move the center of mass). The background of this page is my own physics simulation 
        running fully in your browser; it is calculating the physical effects of gravitational 
        wave propagation on orbiting bodies. The mathematical model even behaves according 
        to special and general relativity, approximating the space-time warping and relativistic 
        effects near the speed of light.
      </p>
      <p className="mb-10">
      Try getting the white ball to orbit your mouse cursor.
      </p>
      <h2 className= "mb-6 text-2xl font-bold text-[#75faf6]">
        Personal Interests
      </h2>
      <p className="mb-4">
      I play on the University of Toronto Physics Student Union hockey team. Though I was 
      born in Montreal, I grew up for the most part in California, so relearning how to 
      play hockey has been a fun challenge over the last couple of years.

      </p>
    
      <p className="mb-10">
      I’ve been playing guitar since I was 7, and it’s my favourite way to unwind. 
      You can check out my music on my <a className="text-[#75FAF6]" target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/jaden_hates_tenor_clef/">music Instagram account</a>.
      </p>
      <h2 className= "mb-6 text-2xl font-bold text-[#75faf6]">
        Contact
      </h2>
      <p className="mb-4">
        Email: <a className="text-[#75FAF6]" href="mailto:jaden.r.alaidroos@gmail.com" >jaden.r.alaidroos@gmail.com</a></p>
        <p className="mb-4">
        LinkedIn: <a className="text-[#75FAF6]" href="https://www.linkedin.com/in/jaden-al-aidroos-5b7727240" >Jaden@LinkedIn</a></p>
      <p></p>
    </section>
    </>
  )
}
// New line doesn't seem to work