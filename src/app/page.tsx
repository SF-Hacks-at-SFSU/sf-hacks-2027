"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import "./styles.css";
import "./home2027.css";
import HomeSections from "./components/HomeSections";

const APPLY_URL = "https://app.sfhacks.io/events/sfhacks-2027";
const TYPED_WORDS = ["Hack", "Play", "Build", "Connect"];

function useTypingLoop(words: string[]) {
	const [text, setText] = useState("");
	useEffect(() => {
		let cancelled = false;
		const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
		void (async () => {
			const step = 140;
			const blink = 1060;
			for (let i = 0; !cancelled; i = (i + 1) % words.length) {
				const word = words[i];
				for (let n = 1; n <= word.length && !cancelled; n++) {
					setText(word.slice(0, n));
					await wait(step);
				}
				await wait(blink);
				for (let n = word.length - 1; n >= 0 && !cancelled; n--) {
					setText(word.slice(0, n));
					await wait(step);
				}
				await wait(blink);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [words]);
	return text;
}

function GreenCursor() {
	useEffect(() => {
		if (!window.matchMedia("(pointer: fine)").matches) return;
		const el = document.createElement("div");
		el.className = "h27-cursor";
		document.body.appendChild(el);
		document.documentElement.classList.add("h27-has-cursor");
		const move = (e: MouseEvent) => {
			el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
		};
		window.addEventListener("mousemove", move);
		return () => {
			window.removeEventListener("mousemove", move);
			el.remove();
			document.documentElement.classList.remove("h27-has-cursor");
		};
	}, []);
	return null;
}

export default function Home() {
	const [trailerOpen, setTrailerOpen] = useState(false);
	const typed = useTypingLoop(TYPED_WORDS);

	return (
		<main
			id="home"
			className="h27"
		>
			<GreenCursor />

			<section
				className="h27-hero"
				aria-label="SF Hacks 2027"
			>
				<header className="h27-header">
					<a
						href="#home"
						className="h27-header__logo"
						aria-label="SF Hacks home"
					>
						<img
							src="/figma/logo-white.svg"
							alt="SF Hacks"
						/>
					</a>
					<nav
						className="h27-header__links"
						aria-label="Primary"
					>
						<a href="#faqs">Participant FAQ</a>
						<a href="#sponsors">Our Sponsors</a>
					</nav>
				</header>

				<div className="h27-banner">
					<span>SF Hacks 2027: February 19–21</span>
					<span className="h27-banner__bar">|</span>
					<a href="mailto:sfhacksteam@gmail.com?subject=Sponsoring%20SF%20Hacks%202027">
						Become a Sponsor
					</a>
				</div>

				<div className="h27-hero__stage">
					<video
						className="h27-hero__video"
						src="/hero.mp4"
						autoPlay
						loop
						muted
						playsInline
					/>
					<h1 className="h27-sr">SF Hacks 2027</h1>
					<div className="h27-hero__actions">
						<a
							href={APPLY_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							▶ APPLY NOW
						</a>
						<a
							href="https://app.sfhacks.io/events/sfhacks-2027/judge"
							target="_blank"
							rel="noopener noreferrer"
						>
							▶ APPLY AS JUDGE
						</a>
						<button
							type="button"
							onClick={() => setTrailerOpen(true)}
						>
							▶ START TRAILER
						</button>
					</div>
				</div>
			</section>

			<HomeSections />

			<footer className="h27-footer">
				<a
					href="#home"
					className="h27-footer__top"
				>
					Go to top <span aria-hidden="true">↑</span>
				</a>
				<p
					className="h27-footer__typed"
					aria-label="Hack, Play, Build, Connect"
				>
					<span aria-hidden="true">{typed}</span>
					<span
						className="h27-footer__caret"
						aria-hidden="true"
					/>
				</p>
				<div className="h27-footer__bottom">
					<img
						className="h27-footer__logo"
						src="/figma/logo-black.svg"
						alt="SF Hacks"
					/>
					<p className="h27-footer__date">February 19–21, 2027</p>
					<div className="h27-footer__social">
						<a
							href="https://www.instagram.com/sf.hacks/"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Instagram"
						>
							<img
								src="/figma/instagram.svg"
								alt=""
							/>
						</a>
						<a
							href="https://www.linkedin.com/company/sf-hacks/"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
						>
							<img
								src="/figma/linkedin.svg"
								alt=""
							/>
						</a>
						<a
							className="h27-btn h27-btn--black-pink"
							href={APPLY_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							Apply Now
						</a>
					</div>
				</div>
			</footer>

			{trailerOpen && (
				<div
					className="h27-modal"
					onClick={() => setTrailerOpen(false)}
				>
					<button
						className="h27-modal__close"
						onClick={() => setTrailerOpen(false)}
						aria-label="Close trailer"
					>
						✕
					</button>
					<iframe
						src="https://www.youtube.com/embed/gNIjTGIuQFY?autoplay=1"
						title="SF Hacks 2027 Trailer"
						allow="autoplay; encrypted-media"
						allowFullScreen
					/>
				</div>
			)}
		</main>
	);
}
