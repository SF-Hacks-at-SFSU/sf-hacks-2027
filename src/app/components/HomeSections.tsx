"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

const TEAM = [
	{ name: "Bahara Mehry", role: "President", photo: "bahara" },
	{ name: "Abha Deshpande", role: "Vice President", photo: "abha" },
	{ name: "Dev Gohil", role: "Tech Lead", photo: "dev" },
	{ name: "Serafim Sharkov", role: "Treasurer", photo: "serafim" },
	{ name: "Josue Cruz", role: "Outreach Chair", photo: "josue" },
	{ name: "Rob Brumm", role: "Marketing Co-Lead", photo: "rob" },
	{ name: "Pulkit Burger Singh", role: "Marketing Co-Lead", photo: "bahara" },
	{ name: "Lani Aiko", role: "Design Lead", photo: "lani" },
];

type Logo = { name: string; file: string; w: number };

const SPONSOR_ROWS: { layout: "spread" | "center"; logos: Logo[] }[] = [
	{
		layout: "spread",
		logos: [
			{ name: "Meta", file: "meta", w: 263 },
			{ name: "JFF Ventures", file: "jff-ventures", w: 293 },
			{ name: "Actian", file: "actian", w: 392 },
			{ name: "IBM", file: "ibm", w: 183 },
		],
	},
	{
		layout: "center",
		logos: [
			{ name: "Gilead", file: "gilead", w: 207 },
			{ name: "Fastly", file: "fastly", w: 141 },
		],
	},
	{
		layout: "spread",
		logos: [
			{ name: "TensorStax", file: "tensorstax", w: 54 },
			{ name: "MedSender", file: "medsender", w: 177 },
			{ name: "Inductive Automation", file: "inductive-automation", w: 182 },
			{ name: "CodePath", file: "codepath", w: 69 },
			{ name: "Browserbase", file: "browserbase", w: 155 },
		],
	},
	{
		layout: "spread",
		logos: [
			{ name: "Upstreman", file: "upstreman", w: 51 },
			{ name: "Stand Out Stickers", file: "standout-stickers", w: 87 },
			{ name: "Shipyard", file: "shipyard", w: 52 },
			{
				name: "SF State College of Science & Engineering",
				file: "sf-state-cose",
				w: 125,
			},
			{ name: "OpenMind", file: "openmind", w: 130 },
			{ name: "MLT", file: "mlt", w: 75 },
			{ name: "Dead Eye Coffee", file: "dead-eye-coffee", w: 92 },
		],
	},
	{
		layout: "center",
		logos: [
			{ name: "Broxi AI", file: "broxi-ai", w: 52 },
			{ name: "Arena Club", file: "arena-club", w: 58 },
			{ name: "ACM", file: "acm", w: 51 },
			{ name: "Backboard", file: "backboard", w: 132 },
		],
	},
];

const FAQS: [string, string][] = [
	[
		"What is a hackathon?",
		"A hackathon is a time-bound build sprint. At SF Hacks, you'll have about 36 hours to form a team, dream up a project, and build it from scratch before presenting it to our judges.",
	],
	[
		"When is SF Hacks 2027?",
		"SF Hacks 2027 runs February 19–21, 2027 at San Francisco State University, 1600 Holloway Avenue.",
	],
	[
		"Can I participate with no prior hacking experience?",
		"Absolutely. SF Hacks is beginner-friendly, and plenty of our hackers are first-timers. Mentors, workshops, and starter resources will help you ship your first project.",
	],
	[
		"Who can attend, and do I need to know how to code?",
		"All students are welcome. Designers, writers, product thinkers, and first-time coders all have a place on a team.",
	],
	[
		"Are there travel reimbursements?",
		"We aren't offering travel reimbursements this year. Our Discord is a great place to coordinate carpools with other hackers.",
	],
	[
		"Do I work by myself or with teams?",
		"Either works. Go solo or team up with up to four people. If you arrive without a team, we'll help you find one at kickoff.",
	],
	[
		"Who will I meet at the event?",
		"Student hackers, industry mentors, sponsor representatives, judges, and the SF Hacks organizing team.",
	],
	[
		"Is there a theme for the project?",
		"There's no required theme. Build whatever excites you, or pick one of our optional tracks and sponsor challenges for extra direction and prizes.",
	],
	[
		"How do I prepare?",
		"Bring a laptop, charger, and any hardware you want to hack on. Join our Discord to meet teammates and brainstorm ideas before the weekend.",
	],
	[
		"Is there a code of conduct?",
		"Yes. All attendees must follow the MLH Code of Conduct so the event stays safe and welcoming for everyone.",
	],
	[
		"Where can I contact you?",
		"Email us at sfhacksteam@gmail.com or ask in our Discord. We're happy to help.",
	],
];

const STATS = [
	{ value: 400, pad: 0, suffix: "+", label: "Student Builders" },
	{ value: 36, pad: 3, suffix: "", label: "Hours To Create" },
	{ value: 1, pad: 3, suffix: "", label: "Amazing Weekend" },
];

function useReveal() {
	useEffect(() => {
		const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => {
					if (e.isIntersecting) {
						e.target.classList.add("is-in");
						io.unobserve(e.target);
					}
				});
			},
			{ threshold: 0.15 }
		);
		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	}, []);
}

function CountUp({
	value,
	pad,
	suffix,
}: {
	value: number;
	pad: number;
	suffix: string;
}) {
	const ref = useRef<HTMLSpanElement>(null);
	const [n, setN] = useState(0);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => {
			if (!e.isIntersecting) return;
			io.disconnect();
			const start = performance.now();
			const dur = 900;
			const tick = (t: number) => {
				const p = Math.min(1, (t - start) / dur);
				setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
				if (p < 1) requestAnimationFrame(tick);
			};
			requestAnimationFrame(tick);
		});
		io.observe(el);
		return () => io.disconnect();
	}, [value]);
	return (
		<span ref={ref}>
			{String(n).padStart(pad, "0")}
			{suffix}
		</span>
	);
}

export default function HomeSections() {
	const [active, setActive] = useState(0);
	const [openFaq, setOpenFaq] = useState<number | null>(null);
	const photoRef = useRef<HTMLDivElement>(null);
	useReveal();

	useEffect(() => {
		const el = photoRef.current;
		if (!el) return;
		el.classList.remove("is-switching");
		void el.offsetWidth;
		el.classList.add("is-switching");
	}, [active]);

	return (
		<div className="h27-over">
			<section
				id="about"
				className="h27-about"
			>
				<img
					className="h27-corner h27-corner--tl"
					src="/figma/corner-black.svg"
					alt=""
				/>
				<img
					className="h27-corner h27-corner--tr"
					src="/figma/corner-black.svg"
					alt=""
				/>
				<p
					className="h27-eyebrow"
					data-reveal
				>
					BUILT BY STUDENTS, FOR STUDENTS
				</p>
				<p
					className="h27-about__body"
					data-reveal
				>
					SF Hacks is San Francisco State University&rsquo;s flagship hackathon:
					A foggy weekend where curious people turn bold ideas into real
					projects.
				</p>
				<div
					className="h27-stats"
					data-reveal
				>
					{STATS.map((s) => (
						<div
							key={s.label}
							className="h27-stat"
						>
							<strong>
								<CountUp
									value={s.value}
									pad={s.pad}
									suffix={s.suffix}
								/>
							</strong>
							<span>{s.label}</span>
						</div>
					))}
				</div>
			</section>

			<div className="h27-photo">
				<img
					src="/figma/lance.jpg"
					alt="Hackers gathered around laptops at SF Hacks"
				/>
			</div>

			<section
				className="h27-team"
				aria-labelledby="team-heading"
			>
				<div className="h27-team__list">
					<h2
						id="team-heading"
						className="h27-h1 h27-h1--light"
						data-reveal
					>
						Meet the Team
					</h2>
					<ul data-reveal>
						{TEAM.map((m, i) => (
							<li
								key={m.name}
								className={i === active ? "is-active" : undefined}
								onMouseEnter={() => setActive(i)}
								onFocus={() => setActive(i)}
								tabIndex={0}
							>
								<span className="h27-team__name">{m.name}</span>
								<span className="h27-team__role">{m.role}</span>
							</li>
						))}
					</ul>
					<ul
						className="h27-team__cards"
						data-reveal
					>
						{TEAM.map((m) => (
							<li key={m.name}>
								<div className="h27-team__card-img">
									<img
										src={`/figma/team/${m.photo}.png`}
										alt={`${m.name}, ${m.role}`}
										loading="lazy"
									/>
								</div>
								<span className="h27-team__name">{m.name}</span>
								<span className="h27-team__role">{m.role}</span>
							</li>
						))}
					</ul>
				</div>
				<div
					ref={photoRef}
					className="h27-team__photo"
					data-reveal
				>
					<img
						className="h27-corner h27-corner--photo-tr"
						src="/figma/corner-white.svg"
						alt=""
					/>
					<img
						className="h27-corner h27-corner--photo-bl"
						src="/figma/corner-white.svg"
						alt=""
					/>
					{TEAM.map((m, i) => (
						<img
							key={m.name}
							className={`h27-team__img${i === active ? " is-active" : ""}`}
							src={`/figma/team/${m.photo}.png`}
							alt={i === active ? `${m.name}, ${m.role}` : ""}
						/>
					))}
				</div>
			</section>

			<section
				id="sponsors"
				className="h27-sponsors"
			>
				<h2
					className="h27-h1"
					data-reveal
				>
					Past Sponsors
				</h2>
				<div className="h27-sponsors__grid">
					{SPONSOR_ROWS.map((row, r) => (
						<div
							key={r}
							className={`h27-sponsors__row h27-sponsors__row--${row.layout}${r === 3 ? " h27-sponsors__row--joined" : ""}`}
							data-reveal
						>
							{row.logos.map((l) => (
								<img
									key={l.file}
									src={`/figma/sponsors/${l.file}.png`}
									alt={l.name}
									style={{ "--w": l.w } as React.CSSProperties}
								/>
							))}
						</div>
					))}
				</div>
				<div
					className="h27-become"
					data-reveal
				>
					<h3 className="h27-h1">Become a Sponsor</h3>
					<p>
						Put your brand in front of the Bay Area&rsquo;s next <br />
						generation of builders.
					</p>
					<a
						className="h27-btn h27-btn--outline-black"
						href="mailto:sfhacksteam@gmail.com?subject=Sponsoring%20SF%20Hacks%202027"
					>
						Get In Contact
					</a>
				</div>
			</section>

			<section
				id="faqs"
				className="h27-faq"
			>
				<div className="h27-faq__table">
					<div className="h27-faq__row h27-faq__row--head">
						<span className="h27-faq__num">?</span>
						<h2 className="h27-h1 h27-h1--light">FAQ</h2>
					</div>
					{FAQS.map(([q, a], i) => {
						const open = openFaq === i;
						return (
							<div
								key={q}
								className={`h27-faq__row${open ? " is-open" : ""}`}
							>
								<span className="h27-faq__num">
									{String(i + 1).padStart(2, "0")}
								</span>
								<div>
									<button
										type="button"
										aria-expanded={open}
										onClick={() => setOpenFaq(open ? null : i)}
									>
										{q} {open ? "▲" : "▼"}
									</button>
									{open && <p className="h27-faq__answer">{a}</p>}
								</div>
							</div>
						);
					})}
				</div>
				<div
					className="h27-kitty"
					aria-hidden="true"
				>
					<img
						className="h27-kitty__q"
						src="/figma/kitty-q.png"
						alt=""
					/>
					<img
						className="h27-kitty__cat"
						src="/figma/kitty.png"
						alt=""
					/>
				</div>
			</section>

			<section className="h27-ask">
				<div data-reveal>
					<h2 className="h27-h1 h27-h1--light">Still have questions?</h2>
					<p>We&rsquo;re happy to help.</p>
				</div>
				<div
					className="h27-ask__btns"
					data-reveal
				>
					<a
						className="h27-btn h27-btn--solid-white"
						href="https://discord.gg/P5PsDR6G7W"
						target="_blank"
						rel="noopener noreferrer"
					>
						Ask On Discord
					</a>
					<a
						className="h27-btn h27-btn--outline-white"
						href="mailto:sfhacksteam@gmail.com"
					>
						Email Us
					</a>
				</div>
			</section>
		</div>
	);
}
