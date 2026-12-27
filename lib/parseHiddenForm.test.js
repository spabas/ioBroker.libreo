"use strict";

const { expect } = require("chai");
const { parseHiddenForm } = require("./parseHiddenForm");

describe("parseHiddenForm", () => {
	it("liest action und versteckte Felder einer OIDC-form_post-Antwort", () => {
		const html = `<html><body onload="document.forms[0].submit()">
			<form method="post" action="https://app.example.com/callback?x=1&amp;y=2">
				<input type="hidden" name="code" value="abc&#x2F;123&amp;z"/>
				<INPUT TYPE='hidden' NAME='state' VALUE='s t'>
				<input type="hidden" name="session_state" value="">
				<input type="submit" name="go" value="Weiter">
			</form></body></html>`;
		const r = parseHiddenForm(html);
		expect(r.action).to.equal("https://app.example.com/callback?x=1&y=2");
		expect(r.fields).to.deep.equal({ code: "abc/123&z", state: "s t", session_state: "" });
	});

	it("liefert leere Felder ohne Formular", () => {
		expect(parseHiddenForm("<html></html>")).to.deep.equal({ action: undefined, fields: {} });
		expect(parseHiddenForm(undefined)).to.deep.equal({ action: undefined, fields: {} });
	});
});
