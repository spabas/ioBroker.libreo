"use strict";

/**
 * Liest aus einer HTML-Antwort die action-URL des ersten <form> und alle <input type="hidden">-Felder darin.
 * Ersetzt cheerio (nur hierfür genutzt) und dessen Parser-Abhängigkeiten.
 * @param {unknown} html
 * @returns {{ action: string | undefined, fields: Record<string, string> }}
 */
function parseHiddenForm(html) {
	const text = typeof html === "string" ? html : String(html ?? "");
	const decode = (s) => s
		.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
		.replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
		.replace(/&quot;/g, "\"").replace(/&#39;|&apos;/g, "'")
		.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
	const attrs = (tag) => {
		/** @type {Record<string, string>} */
		const a = {};
		const re = /([^\s=/>"']+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g;
		let m;
		while ((m = re.exec(tag)) !== null) a[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
		return a;
	};
	const formMatch = /<form\b([^>]*)>([\s\S]*?)(?:<\/form>|$)/i.exec(text);
	if (!formMatch) return { action: undefined, fields: {} };
	const action = attrs(formMatch[1]).action;
	/** @type {Record<string, string>} */
	const fields = {};
	for (const m of formMatch[2].matchAll(/<input\b([^>]*)>/gi)) {
		const a = attrs(m[1]);
		if ((a.type ?? "").toLowerCase() === "hidden" && a.name !== undefined) fields[a.name] = a.value ?? "";
	}
	return { action, fields };
}

module.exports = { parseHiddenForm };
