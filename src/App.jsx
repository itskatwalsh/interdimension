import { useState, useEffect } from "react";

const NAV = [
  { id: "mission", label: "THE MISSION" },
  { id: "experience", label: "THE EXPERIENCE" },
  { id: "ship", label: "THE SHIP" },
  { id: "why", label: "WHY THIS WORKS" },
  { id: "model", label: "BUSINESS MODEL" },
  { id: "phases", label: "ROADMAP" },
  { id: "partners", label: "JOIN US" },
];

const SECTIONS = {
  mission: (
    <div>
      <p className="tagline">
        Earth's collective joy has been compromised.<br />
        The antidote is frequency.
      </p>
      <p className="body">
        Something has been draining us. The disconnection. The noise. The slow erosion of wonder.
        You feel it. We all do. And we've been waiting — without knowing what we were waiting for.
      </p>
      <p className="body">
        <strong>Interdimension</strong> is the answer to that waiting.
      </p>
      <p className="body">
        You've been recruited as crew aboard the <em>SS Space Kitty</em> — an interdimensional
        dance floor vessel on a mission to restore what's been lost. Your propulsion system is
        house music. Your crew is everyone in this room. The mission briefing begins at the terminal.
      </p>
      <div className="callout">
        "This isn't a party you attend.<br />
        This is a mission you join."
      </div>
      <p className="body">
        Interdimension is a full-arc immersive electronic music experience — part rave,
        part mythology, part collective ritual. Every element is choreographed to move
        you through dimensional space and return you changed. The dark force is real.
        The joy is the weapon. And the dance floor is the ship.
      </p>
    </div>
  ),

  experience: (
    <div>
      <p className="tagline" style={{fontSize: "1.5rem"}}>
        A 3.5-hour journey.<br />Four acts. One crew.
      </p>
      <p className="body">
        Every moment of Interdimension is intentional. From the second you arrive to the
        moment you step back into the night — transformed — the experience is choreographed
        to take you somewhere you've never been, with people you'll never forget.
      </p>

      <div className="acts-full">
        <div className="act-full">
          <div className="act-meta">
            <span className="act-tag">ACT I</span>
            <span className="act-dur">40 min</span>
          </div>
          <h3 className="act-h">The Terminal</h3>
          <p className="act-body">
            You land in the terminal — a transitional world between here and there. 
            The outside is already behind you. Environmental storytelling fills the space: 
            folklore of the mission, transmissions from previous crews, artifacts from 
            dimensions already visited. A welcome drink. Strangers becoming crewmates.
            Kat's voice comes through the system — calm, authoritative, intriguing.
          </p>
          <p className="act-body">
            <em>This is where the world falls away. You don't even notice it happening.</em>
          </p>
        </div>

        <div className="act-divider">↓</div>

        <div className="act-full">
          <div className="act-meta">
            <span className="act-tag">ACT II</span>
            <span className="act-dur">10 min</span>
          </div>
          <h3 className="act-h">The Boarding Call</h3>
          <p className="act-body">
            A crew member — the Captain — gathers everyone. This is the ritual. 
            The portal. The moment of no return. Together, the crew boards the 
            SS Space Kitty. The frequency builds. The lights shift. 
            You feel it in your chest before you understand it.
          </p>
        </div>

        <div className="act-divider">↓</div>

        <div className="act-full highlight">
          <div className="act-meta">
            <span className="act-tag">ACT III</span>
            <span className="act-dur">90 min</span>
          </div>
          <h3 className="act-h">The Transmission</h3>
          <p className="act-body">
            The dance floor is the ship. The music is the engine. And you — all of you — 
            are the crew generating the frequency needed to complete the mission.
          </p>
          <p className="act-body">
            Projection mapping narrates the journey: <em>Now entering Dimension Three... 
            Frequency levels rising... The dark force is weakening.</em> The music shifts 
            with each dimensional crossing. Voiceover transmissions weave through the set. 
            The story moves. The music moves. You move.
          </p>
          <p className="act-body">
            This is a house music dance party at its core. The mythology doesn't 
            interrupt the experience — it <em>deepens</em> it. You're dancing because 
            it feels incredible. And because the world literally needs you to.
          </p>
          <div className="light-schedule">
            <div className="ls-label">LIGHT & NARRATIVE ARC</div>
            {[
              ["0:00–0:15", "Arrival on the ship", "Deep indigo, slow pulse, ambient build"],
              ["0:15–0:40", "Dimensional entry", "Shifting blues, projection map activates: Dimension One"],
              ["0:40–1:00", "Propulsion peak", "Full rig: movers, lasers, haze — maximum frequency"],
              ["1:00–1:15", "Dimensional crossing", "Whiteout flash → Dimension Five announced → music drop"],
              ["1:15–1:30", "Mission critical", "Red/gold tones, narrative climax, collective peak energy"],
              ["1:30–1:40", "Victory transmission", "Warm light wash, final build and resolution"],
            ].map(([time, title, desc]) => (
              <div className="ls-row" key={time}>
                <span className="ls-time">{time}</span>
                <span className="ls-title">{title}</span>
                <span className="ls-desc">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="act-divider">↓</div>

        <div className="act-full">
          <div className="act-meta">
            <span className="act-tag">ACT IV</span>
            <span className="act-dur">45–60 min</span>
          </div>
          <h3 className="act-h">The Afterglow</h3>
          <p className="act-body">
            The mission is complete. The ship lands gently. Crew returns to a second 
            floor space — softer light, ambient sound, the energy still warm in the room. 
            This is not the end of the experience. This is the integration.
          </p>
          <p className="act-body">
            People talk to strangers like they've known them for years. They buy the 
            merch because they want the memory on their body. They pull out their phones 
            not to scroll — but to text their friends: <em>you need to come next time.</em>
          </p>
        </div>
      </div>
    </div>
  ),

  ship: (
    <div>
      <p className="tagline" style={{fontSize: "1.5rem"}}>
        Meet the SS Space Kitty.
      </p>
      <p className="body">
        Every great mission needs a vessel. Ours is the SS Space Kitty — an 
        interdimensional dance floor ship that has been traveling between dimensions 
        collecting frequency, restoring joy, and recruiting the right crew for the 
        most important mission in the universe.
      </p>
      <p className="body">
        The dark force doesn't fight with weapons. It fights with disconnection. 
        With numbness. With the quiet epidemic of people who've forgotten how to 
        feel something real together. The SS Space Kitty's weapon is the opposite 
        of all of that: collective awe, wonder, imagination, and the primal 
        human act of dancing together with intention.
      </p>
      <div className="callout">
        "The dark force cannot survive in a room where 250 people are<br />
        completely present, completely free, and moving as one."
      </div>
      <p className="body">
        This is the mythology that runs beneath Interdimension. It doesn't need 
        to be explained — it needs to be <em>felt</em>. And it is. Every time.
      </p>
      <div className="lore-grid">
        {[
          ["THE VESSEL", "SS Space Kitty", "An interdimensional dance floor ship. Two decks. Infinite missions."],
          ["THE CREW", "You. All of you.", "250 humans recruited for their capacity to feel. No experience required."],
          ["THE MISSION", "Restore collective joy", "The dark force drains. The frequency heals. The dance floor is the weapon."],
          ["THE CAPTAIN", "Kat Walsh", "Transmitter, curator, guide. Has been preparing for this for years."],
          ["THE ENGINE", "House music", "Deep, soulful, driving. The exact frequency required for dimensional travel."],
          ["THE WEAPON", "Collective awe", "Wonder. Imagination. The thing humans produce when they move together."],
        ].map(([label, name, desc]) => (
          <div className="lore-card" key={label}>
            <span className="lore-label">{label}</span>
            <span className="lore-name">{name}</span>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  ),

  why: (
    <div>
      <p className="tagline" style={{fontSize: "1.5rem"}}>
        Why this works.<br />Why it matters. Why now.
      </p>
      <p className="body">
        Interdimension isn't built on a trend. It's built on something older and 
        more reliable than any market report: the human need to feel awe, to 
        connect, to move together, and to be part of something larger than yourself.
      </p>

      <div className="why-blocks">
        {[
          {
            title: "Collective Awe",
            body: "Neuroscience is now confirming what every great DJ already knows: when humans experience awe together, something measurable happens. Heart rates synchronize. Oxytocin releases. The sense of individual self temporarily dissolves into something shared. Interdimension is engineered to produce that state — repeatedly, intentionally, and joyfully."
          },
          {
            title: "Wonder & Imagination",
            body: "The SS Space Kitty mythology gives people permission to play. To be in on something. To be part of a story that is genuinely, delightfully absurd and deeply meaningful at the same time. Adults are starving for permission to use their imagination. We give it to them — with a sound system."
          },
          {
            title: "Real Human Connection",
            body: "You cannot experience Interdimension alone. The mission requires the whole crew. You board together. You dance together. You land together. The afterglow turns strangers into people who hug goodbye. In an era of terminal isolation, this is not a small thing."
          },
          {
            title: "Genuine Fun",
            body: "People love to dance. This is not a complicated insight — but it's one the 'wellness experience' market keeps forgetting. Interdimension doesn't require you to be spiritual, sober, or enlightened. It requires you to show up and move. Everything else happens on its own."
          },
          {
            title: "A Market Gap",
            body: "The immersive entertainment market is bifurcating: massive permanent installs on one end, disposable pop-ups on the other. The touring, story-driven, music-centered experience with real mythological depth? That lane is wide open. Interdimension was built for exactly that gap."
          },
        ].map(({ title, body }) => (
          <div className="why-block" key={title}>
            <h3 className="why-title">{title}</h3>
            <p className="why-body">{body}</p>
          </div>
        ))}
      </div>
    </div>
  ),

  model: (
    <div>
      <p className="tagline" style={{fontSize: "1.4rem"}}>
        Built to tour.<br />Designed to scale.
      </p>
      <p className="body">
        Interdimension is city-agnostic from inception. No permanent infrastructure 
        required. The IP travels. The mythology travels. The crew assembles locally. 
        The SS Space Kitty lands wherever the frequency is right.
      </p>
      <div className="revenue-streams">
        {[
          { tier: "PRIMARY", name: "Tiered Ticketing", desc: "General Admission ($55–$75) · VIP ($100–$125, elevated floor + hosted bar) · Founding Crew presale. Target 200–300 guests per night." },
          { tier: "PRIMARY", name: "Brand Sponsorships", desc: "Integrated activations — not logos on banners. Premium beverage, audio/tech, wellness, or fashion brands whose identity aligns with the mission. Flat fee + performance." },
          { tier: "SECONDARY", name: "Kat's Meow Merch", desc: "Limited-edition Interdimension x Kat's Meow city drops. Scarcity model. Sold in the Afterglow — when emotional openness is at its peak." },
          { tier: "SECONDARY", name: "Earned Media Package", desc: "15% of capacity reserved for press, influencers, and cultural connectors. Tiered: LA Times / RA / TimeOut → nightlife/culture creators → underground taste-makers." },
          { tier: "FUTURE", name: "Touring License / Co-Production", desc: "City partners absorb local costs in exchange for revenue share. Interdimension provides IP, creative direction, and talent. The model scales without proportional capital." },
          { tier: "FUTURE", name: "Dome Format", desc: "Phase 3 outdoor/festival edition using portable inflatable dome infrastructure. Interdimension becomes a headline-capable touring experience." },
        ].map(({ tier, name, desc }) => (
          <div className={`rs-row ${tier === "PRIMARY" ? "primary" : tier === "FUTURE" ? "future" : ""}`} key={name}>
            <span className="rs-tier">{tier}</span>
            <div>
              <span className="rs-name">{name}</span>
              <p className="rs-desc">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),

  phases: (
    <div>
      <p className="tagline" style={{fontSize: "1.4rem"}}>Four phases.<br />One vision.</p>
      {[
        {
          phase: "PHASE 0", title: "Foundation", time: "Now — 8 weeks", color: "#9b6dde",
          items: ["Lock name, visual identity, and world bible", "Build sizzle reel with AI visuals + music", "Secure DTLA two-floor space (existing contact)", "Launch Founding Crew presale waitlist", "Begin sponsor outreach: 1–2 anchor partners", "Record terminal voiceover transmissions"],
        },
        {
          phase: "PHASE 1", title: "LA Proof of Concept", time: "Month 3–5", color: "#4d7cbb",
          items: ["1–2 weekend run, DTLA two-floor space", "200–300 guests per night, fully ticketed", "Kat as resident DJ + Captain", "Professional photo/video documentation team on site", "Trip On This press coverage + content campaign", "15% comp list: press, influencers, taste-makers"],
        },
        {
          phase: "PHASE 2", title: "Touring Pilot", time: "Month 6–12", color: "#2d9b7a",
          items: ["3 cities: LA anchor + SF + Austin or NYC", "2–4 weekend runs per city", "Sponsor partners travel with the show", "Kat's Meow city-edition drops in Afterglow", "Co-production partners in each city absorb local costs", "Investor conversations backed by real data"],
        },
        {
          phase: "PHASE 3", title: "Infrastructure + Scale", time: "Year 2+", color: "#bb7a2d",
          items: ["Anchor residency in one city", "Own or lease portable production equipment", "Interdimension IP with licensing potential", "Dome format for outdoor/festival editions", "Interdimension becomes a household name in experiential entertainment"],
        },
      ].map(({ phase, title, time, color, items }) => (
        <div className="phase" key={phase} style={{"--ph-color": color}}>
          <div className="ph-head">
            <span className="ph-tag">{phase}</span>
            <span className="ph-title">{title}</span>
            <span className="ph-time">{time}</span>
          </div>
          <ul className="ph-list">
            {items.map(i => <li key={i}>{i}</li>)}
          </ul>
        </div>
      ))}
    </div>
  ),

  partners: (
    <div>
      <p className="tagline" style={{fontSize: "1.4rem"}}>
        We're not looking for investors.<br />
        We're looking for co-architects of something new.
      </p>
      <p className="body">
        Interdimension is in its founding phase. The people who come in now 
        don't just fund an event — they become part of the mythology. 
        Their name is on the first mission. Their logo is on the first transmission.
        Their brand is in the room when the dark force retreats for the first time.
      </p>

      <div className="partner-section-label">FINANCIAL PARTNERS</div>
      <div className="partner-tiers">
        {[
          { name: "FOUNDING SPONSOR", range: "$5K – $15K", desc: "Brand integration across Phase 1 LA run. Content rights. Named in all press materials. First right of refusal for touring expansion." },
          { name: "CO-PRODUCER", range: "$20K – $50K", desc: "Production co-funding in exchange for revenue share and equity consideration. Shape the experience from the inside. Join the creative council." },
          { name: "SPACE PARTNER", range: "In-Kind / Rev Share", desc: "Venue at reduced or deferred cost in exchange for co-branding, revenue participation, and first option on future residency or anchor partnership." },
        ].map(({ name, range, desc }) => (
          <div className="partner-tier" key={name}>
            <span className="pt-name">{name}</span>
            <span className="pt-range">{range}</span>
            <p className="pt-desc">{desc}</p>
          </div>
        ))}
      </div>

      <div className="partner-section-label" style={{marginTop: "2.5rem"}}>EARNED MEDIA & PRESS</div>
      <p className="body">
        15% of capacity at every run is reserved for people whose presence 
        and voice matters more than their ticket purchase. This is not charity — 
        it's strategy. The right people in the room on night one creates the 
        cultural moment that sells out night ten.
      </p>
      <div className="media-tiers">
        {[
          { tier: "PRESS", desc: "LA Times culture desk, TimeOut LA, Resident Advisor, Do LA, Vice, i-D. Pitch angle: a new category of immersive experience has arrived in LA." },
          { tier: "CREATORS", desc: "LA-based nightlife, electronic music, wellness-adjacent, and experiential content creators. 10K–300K range. People who will document the journey, not just pose in front of it." },
          { tier: "CONNECTORS", desc: "Bookers, creative directors, underground taste-makers. No follower count required. Their word-of-mouth is the most valuable currency in the room." },
        ].map(({ tier, desc }) => (
          <div className="media-row" key={tier}>
            <span className="media-tier">{tier}</span>
            <p className="media-desc">{desc}</p>
          </div>
        ))}
      </div>

      <div className="callout" style={{marginTop: "2.5rem"}}>
        Created by Kat Walsh — Kat's Meow · Trip On This · Life at Catwalk LLC<br />
        <span style={{fontSize: "0.85rem", opacity: 0.6}}>Los Angeles · interdimension.world</span>
      </div>
    </div>
  ),
};

export default function InterdimensionSite() {
  const [active, setActive] = useState("mission");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Courier+Prime:wght@400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .root{min-height:100vh;background:#030309;color:#e0d8f0;font-family:'Georgia',serif;}

        /* HERO */
        .hero{
          padding:5rem 3rem 2.5rem;
          position:relative;overflow:hidden;
          border-bottom:1px solid rgba(255,255,255,0.07);
        }
        .hero::before{
          content:'';position:absolute;inset:-100px;
          background:
            radial-gradient(ellipse at 20% 60%,rgba(100,50,200,0.2) 0%,transparent 55%),
            radial-gradient(ellipse at 85% 15%,rgba(30,80,200,0.12) 0%,transparent 45%),
            radial-gradient(ellipse at 60% 90%,rgba(60,20,140,0.15) 0%,transparent 40%);
          pointer-events:none;
        }
        .hero-eyebrow{
          font-family:'Courier Prime',monospace;
          font-size:0.62rem;letter-spacing:0.3em;text-transform:uppercase;
          color:rgba(180,150,255,0.5);margin-bottom:1rem;
        }
        .hero-title{
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(3.5rem,10vw,7rem);font-weight:300;
          letter-spacing:0.06em;line-height:0.92;color:#f0eae0;
        }
        .hero-title em{font-style:italic;color:rgba(190,160,255,0.95);}
        .hero-sub{
          font-family:'Courier Prime',monospace;font-size:0.65rem;
          letter-spacing:0.2em;text-transform:uppercase;
          color:rgba(180,165,210,0.4);margin-top:1.2rem;
        }
        .hero-mission{
          font-family:'Cormorant Garamond',serif;font-style:italic;
          font-size:1.1rem;color:rgba(200,180,240,0.7);
          margin-top:1.5rem;line-height:1.6;max-width:500px;
        }

        /* NAV */
        .nav{
          display:flex;border-bottom:1px solid rgba(255,255,255,0.07);
          overflow-x:auto;scrollbar-width:none;
        }
        .nav::-webkit-scrollbar{display:none;}
        .nb{
          background:none;border:none;
          border-right:1px solid rgba(255,255,255,0.05);
          color:rgba(180,165,210,0.4);
          font-family:'Courier Prime',monospace;font-size:0.58rem;
          letter-spacing:0.18em;text-transform:uppercase;
          padding:1rem 1.4rem;cursor:pointer;white-space:nowrap;
          flex-shrink:0;transition:all 0.2s;
        }
        .nb:hover{color:rgba(200,180,255,0.7);background:rgba(255,255,255,0.02);}
        .nb.active{
          color:#c8b4ff;background:rgba(120,80,200,0.12);
          border-bottom:2px solid rgba(160,110,255,0.6);
        }

        /* CONTENT */
        .content{padding:3rem;max-width:880px;margin:0 auto;}
        .sec-label{
          font-family:'Courier Prime',monospace;font-size:0.6rem;
          letter-spacing:0.28em;text-transform:uppercase;
          color:rgba(180,150,255,0.45);margin-bottom:2rem;
          display:flex;align-items:center;gap:1rem;
        }
        .sec-label::after{content:'';flex:1;height:1px;background:rgba(255,255,255,0.05);}

        .tagline{
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(1.6rem,3vw,2.2rem);font-weight:300;font-style:italic;
          line-height:1.3;color:#f0eae0;margin-bottom:2rem;
        }
        .body{
          font-family:'Cormorant Garamond',serif;font-size:1.12rem;
          line-height:1.85;color:rgba(215,205,230,0.8);margin-bottom:1.5rem;
        }
        .body strong{color:#f0eae0;font-weight:600;}
        .body em{font-style:italic;color:rgba(195,170,255,0.9);}
        .callout{
          border-left:2px solid rgba(160,110,255,0.45);
          padding:1.2rem 1.5rem;margin:2rem 0;
          font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.1rem;
          color:rgba(200,178,255,0.8);background:rgba(120,80,200,0.06);line-height:1.7;
        }

        /* ACTS */
        .acts-full{display:flex;flex-direction:column;gap:0;margin:2rem 0;}
        .act-full{
          padding:1.8rem 2rem;border:1px solid rgba(255,255,255,0.07);
          background:#030309;margin-bottom:1px;
        }
        .act-full.highlight{background:rgba(120,80,200,0.07);}
        .act-meta{display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem;}
        .act-tag{
          font-family:'Courier Prime',monospace;font-size:0.6rem;
          letter-spacing:0.22em;text-transform:uppercase;color:rgba(180,150,255,0.55);
        }
        .act-dur{
          font-family:'Courier Prime',monospace;font-size:0.6rem;
          letter-spacing:0.15em;color:rgba(160,140,200,0.4);
        }
        .act-h{
          font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:600;
          color:#f0eae0;margin-bottom:0.8rem;
        }
        .act-body{
          font-family:'Cormorant Garamond',serif;font-size:1rem;
          line-height:1.75;color:rgba(205,195,220,0.72);margin-bottom:0.8rem;
        }
        .act-body em{font-style:italic;color:rgba(190,165,255,0.8);}
        .act-divider{
          text-align:center;padding:0.5rem;
          font-family:'Courier Prime',monospace;color:rgba(160,130,255,0.3);font-size:0.9rem;
        }

        /* LIGHT SCHEDULE */
        .light-schedule{
          margin-top:1.5rem;border:1px solid rgba(255,255,255,0.06);
          background:rgba(0,0,0,0.3);
        }
        .ls-label{
          font-family:'Courier Prime',monospace;font-size:0.55rem;
          letter-spacing:0.2em;text-transform:uppercase;
          color:rgba(180,150,255,0.4);padding:0.8rem 1rem;
          border-bottom:1px solid rgba(255,255,255,0.05);
        }
        .ls-row{
          display:grid;grid-template-columns:90px 1fr 1fr;gap:0.8rem;
          padding:0.65rem 1rem;border-bottom:1px solid rgba(255,255,255,0.04);
          align-items:start;
        }
        .ls-row:last-child{border-bottom:none;}
        .ls-time{font-family:'Courier Prime',monospace;font-size:0.6rem;color:rgba(180,150,255,0.5);}
        .ls-title{font-family:'Cormorant Garamond',serif;font-size:0.9rem;color:#d8d0e8;}
        .ls-desc{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:0.85rem;color:rgba(180,165,200,0.55);}

        /* LORE GRID */
        .lore-grid{
          display:grid;grid-template-columns:1fr 1fr;gap:1px;
          background:rgba(255,255,255,0.05);margin:2rem 0;
        }
        .lore-card{background:#030309;padding:1.4rem 1.6rem;display:flex;flex-direction:column;gap:0.3rem;}
        .lore-label{font-family:'Courier Prime',monospace;font-size:0.55rem;letter-spacing:0.2em;text-transform:uppercase;color:rgba(180,150,255,0.45);}
        .lore-name{font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-weight:600;color:#f0eae0;}
        .lore-card p{font-family:'Cormorant Garamond',serif;font-size:0.95rem;line-height:1.6;color:rgba(195,185,215,0.65);}

        /* WHY BLOCKS */
        .why-blocks{display:flex;flex-direction:column;gap:1px;background:rgba(255,255,255,0.05);margin:2rem 0;}
        .why-block{background:#030309;padding:1.5rem 2rem;}
        .why-title{font-family:'Cormorant Garamond',serif;font-size:1.15rem;font-weight:600;color:#f0eae0;margin-bottom:0.6rem;}
        .why-body{font-family:'Cormorant Garamond',serif;font-size:1rem;line-height:1.75;color:rgba(200,190,218,0.7);}

        /* REVENUE STREAMS */
        .revenue-streams{display:flex;flex-direction:column;gap:1px;background:rgba(255,255,255,0.05);margin:2rem 0;}
        .rs-row{background:#030309;padding:1.3rem 1.8rem;display:grid;grid-template-columns:90px 1fr;gap:1rem;align-items:start;}
        .rs-row.primary{background:rgba(120,80,200,0.07);}
        .rs-row.future{background:rgba(40,100,80,0.06);}
        .rs-tier{font-family:'Courier Prime',monospace;font-size:0.52rem;letter-spacing:0.18em;text-transform:uppercase;color:rgba(180,150,255,0.45);padding-top:0.2rem;}
        .rs-name{display:block;font-family:'Cormorant Garamond',serif;font-size:1.05rem;font-weight:600;color:#f0eae0;margin-bottom:0.3rem;}
        .rs-desc{font-family:'Cormorant Garamond',serif;font-size:0.95rem;line-height:1.6;color:rgba(195,182,218,0.65);}

        /* PHASES */
        .phase{
          border:1px solid rgba(255,255,255,0.07);padding:1.5rem 2rem;
          margin-bottom:1rem;border-left:3px solid var(--ph-color,rgba(180,150,255,0.4));
        }
        .ph-head{display:flex;align-items:baseline;gap:1rem;margin-bottom:1rem;flex-wrap:wrap;}
        .ph-tag{
          font-family:'Courier Prime',monospace;font-size:0.55rem;letter-spacing:0.22em;
          color:var(--ph-color);background:rgba(255,255,255,0.04);padding:0.2rem 0.5rem;
        }
        .ph-title{font-family:'Cormorant Garamond',serif;font-size:1.2rem;font-weight:600;color:#f0eae0;}
        .ph-time{font-family:'Courier Prime',monospace;font-size:0.58rem;letter-spacing:0.1em;color:rgba(170,155,200,0.4);margin-left:auto;}
        .ph-list{list-style:none;display:flex;flex-direction:column;gap:0.35rem;}
        .ph-list li{
          font-family:'Cormorant Garamond',serif;font-size:1rem;line-height:1.5;
          color:rgba(205,195,225,0.7);padding-left:1rem;position:relative;
        }
        .ph-list li::before{content:'—';position:absolute;left:0;color:rgba(160,120,255,0.35);}

        /* PARTNERS */
        .partner-section-label{
          font-family:'Courier Prime',monospace;font-size:0.6rem;letter-spacing:0.25em;
          text-transform:uppercase;color:rgba(180,150,255,0.5);
          margin-bottom:1.2rem;padding-bottom:0.5rem;
          border-bottom:1px solid rgba(255,255,255,0.06);
        }
        .partner-tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(255,255,255,0.05);margin-bottom:1.5rem;}
        .partner-tier{background:#030309;padding:1.4rem;display:flex;flex-direction:column;gap:0.4rem;}
        .pt-name{font-family:'Courier Prime',monospace;font-size:0.55rem;letter-spacing:0.18em;text-transform:uppercase;color:rgba(180,150,255,0.55);}
        .pt-range{font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:300;color:rgba(195,170,255,0.9);}
        .pt-desc{font-family:'Cormorant Garamond',serif;font-size:0.92rem;line-height:1.6;color:rgba(190,178,215,0.62);}
        .media-tiers{display:flex;flex-direction:column;gap:1px;background:rgba(255,255,255,0.05);margin-top:1rem;}
        .media-row{background:#030309;padding:1.1rem 1.5rem;display:grid;grid-template-columns:110px 1fr;gap:1rem;align-items:start;}
        .media-tier{font-family:'Courier Prime',monospace;font-size:0.58rem;letter-spacing:0.18em;text-transform:uppercase;color:rgba(180,150,255,0.5);padding-top:0.1rem;}
        .media-desc{font-family:'Cormorant Garamond',serif;font-size:0.97rem;line-height:1.65;color:rgba(195,182,218,0.68);}

        @media(max-width:640px){
          .hero{padding:3rem 1.5rem 2rem;}
          .content{padding:2rem 1.5rem;}
          .lore-grid{grid-template-columns:1fr;}
          .partner-tiers{grid-template-columns:1fr;}
          .ls-row{grid-template-columns:70px 1fr;}
          .ls-desc{display:none;}
          .rs-row{grid-template-columns:1fr;}
          .media-row{grid-template-columns:1fr;}
          .act-full{padding:1.3rem 1.2rem;}
        }
      `}</style>

      <div className="hero">
        <div className="hero-eyebrow">Los Angeles · Founding Season 2026</div>
        <div className="hero-title">INTER<em>DIMENSION</em></div>
        <div className="hero-sub">An Immersive Electronic Music Experience</div>
        <div className="hero-mission">
          Earth's collective joy has been compromised.<br />
          You've been recruited. The SS Space Kitty is waiting.
        </div>
      </div>

      <nav className="nav">
        {NAV.map(n => (
          <button
            key={n.id}
            className={`nb ${active === n.id ? "active" : ""}`}
            onClick={() => setActive(n.id)}
          >
            {n.label}
          </button>
        ))}
      </nav>

      <div className="content">
        <div className="sec-label">{NAV.find(n => n.id === active)?.label}</div>
        {SECTIONS[active]}
      </div>
    </div>
  );
}
