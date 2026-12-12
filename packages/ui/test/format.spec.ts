import { describe, expect, it } from "bun:test";
import { formatMoney, formatMoneyCompact } from "../src/lib/format";

describe("money format", () => {
	it("writes the same text whatever locale the machine uses", () => {
		const NumberFormat = Intl.NumberFormat;
		const locales: unknown[] = [];
		Intl.NumberFormat = new Proxy(NumberFormat, {
			construct(target, args) {
				locales.push(args[0]);
				return Reflect.construct(target, args);
			},
		});

		try {
			expect(formatMoney(1_500_000, "usd")).toBe("$15,000");
			expect(formatMoney(866_142, "gbp")).toBe("£8,661.42");
			expect(formatMoneyCompact(72_300_000, "usd")).toBe("$723K");
		} finally {
			Intl.NumberFormat = NumberFormat;
		}

		expect(locales).not.toContain(undefined);
	});
});
