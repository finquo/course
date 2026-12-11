import { DISCOUNT_LABEL, inr, PRICE, PRICE_WAS } from "../lib/constants";

export function Brand({ href = "#top" }: { href?: string }) {
	return (
		<a className="brand" href={href} aria-label="Finquo Junior home">
			<svg aria-hidden="true">
				<use href="#logo" />
			</svg>
			<div>
				<b>FINQUO</b>
				<span>Junior</span>
			</div>
		</a>
	);
}

export function PriceBox() {
	return (
		<div className="pricebox">
			<div className="row">
				<span className="price">{inr(PRICE)}</span>
				<span className="gst">incl. GST</span>
			</div>
			<div className="row">
				<span className="was">
					<s>{inr(PRICE_WAS)} + GST</s>
				</span>
				<span className="save">{DISCOUNT_LABEL}</span>
			</div>
		</div>
	);
}
