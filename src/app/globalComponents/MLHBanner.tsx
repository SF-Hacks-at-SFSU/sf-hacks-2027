"use client";

/* eslint-disable @next/next/no-img-element */
import { usePathname } from "next/navigation";

export function MLHBanner() {
	const isHome = usePathname() === "/";
	return (
		<a
			id="mlh-trust-badge"
			style={
				isHome
					? {
							display: "block",
							position: "absolute",
							left: "calc(min(100vw, 1728px) / 1728 * 46)",
							top: 0,
							width: "calc(min(100vw, 1728px) / 1728 * 107)",
							minWidth: "52px",
							zIndex: 10000,
						}
					: {
							display: "block",
							maxWidth: "56px",
							minWidth: "44px",
							position: "fixed",
							left: "20px",
							top: 0,
							width: "6%",
							zIndex: 10000,
						}
			}
			href="https://mlh.io/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2026-season&utm_content=blue"
			target="_blank"
		>
			<img
				src={
					isHome
						? "/figma/mlh-black.svg"
						: "https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-blue.svg"
				}
				alt="Major League Hacking 2027 Hackathon Season"
				style={{ width: "100%" }}
			/>
		</a>
	);
}
