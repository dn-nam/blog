import Image from "next/image";
import { ContactForm } from "./contact-form";

const projects = [
  {
    name: "Mentor scheduling",
    href: "https://github.com/dn-nam/community-scheduling-tool",
    text: "Helps mentors abroad and students in Vietnam find a time to talk, with no time zone maths. Made for the Đồng Hành scholarship fund.",
  },
  {
    name: "Vietnam Centre website",
    href: "https://github.com/dn-nam/vietnamcentre-site",
    text: "A draft site in English and Vietnamese for a nonprofit that promotes Vietnamese culture.",
  },
];

function TripleRule() {
  return (
    <div className="triple-rule" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

function OxPose({ className, sizes }: { className: string; sizes: string }) {
  return (
    <div className={`pose ${className}`} aria-hidden="true">
      <Image src="/art/ox-poses.png" alt="" width={1024} height={1024} sizes={sizes} />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-art">
          <Image
            className="hero-ox"
            src="/art/ox-standing.png"
            alt="A red ox peeking out from behind Nam"
            width={1024}
            height={1536}
            sizes="(max-width: 900px) 63vw, 528px"
            preload
          />
          <Image
            className="hero-nam"
            src="/art/nam.png"
            alt="Nam, smiling, printed in blue halftone dots"
            width={1088}
            height={1332}
            sizes="(max-width: 900px) 78vw, 653px"
            preload
          />
        </div>
        <div className="hero-copy">
          <h1>
            Hi, I’m
            <br />
            Nam.
          </h1>
          <p className="lead">
            I work at TSC.ai as Head of Product, in Ho Chi Minh City. For fun, I make little tools
            like <a href="https://adbunny.app">Adbunny</a> and{" "}
            <a href="https://pagekitty.com">Pagekitty</a>.
          </p>
          <a className="button" href="#hello">
            Say hello
          </a>
        </div>
      </section>
      <TripleRule />
      <section className="pro-bono">
        <OxPose className="pose-laptop" sizes="(max-width: 900px) 200vw, 1106px" />
        <div className="pro-bono-copy">
          <h2>Pro bono.</h2>
          <p className="lead">
            I love building things for free. Sadly, I don’t have much free time, so for now I can
            only help projects for the Vietnamese community. If that’s you, come say hi! I hope to
            do a little more in the future.
          </p>
          <ul className="projects">
            {projects.map((project) => (
              <li key={project.name}>
                <div className="project-top">
                  <h3>{project.name}</h3>
                  <a href={project.href} aria-label={`${project.name} on GitHub`}>
                    GitHub ↗
                  </a>
                </div>
                <p>{project.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <TripleRule />
      <section className="hello" id="hello">
        <div className="hello-title">
          <h2>Say hello.</h2>
          <OxPose className="pose-letter" sizes="430px" />
        </div>
        <div className="envelope">
          <div className="paper">
            <ContactForm />
            <div className="address-side" aria-hidden="true">
              <div className="stamp">
                <div className="stamp-picture">
                  <OxPose className="pose-stamp" sizes="533px" />
                  <span>VIỆT NAM</span>
                </div>
              </div>
              <div className="postmark">
                <span>SÀI GÒN</span>
              </div>
              <div className="address">
                <p className="address-name">Nam</p>
                <p className="address-city">Ho Chi Minh City</p>
              </div>
            </div>
          </div>
        </div>
        <nav className="links" aria-label="Elsewhere">
          <a href="https://www.linkedin.com/in/namnhutdinh/">LinkedIn</a>
          <a href="https://github.com/dn-nam">GitHub</a>
        </nav>
      </section>
      <TripleRule />
    </main>
  );
}
