import { describe, expect, it } from "vitest";
import { isAllowedBookingUrl } from "./index";

describe("isAllowedBookingUrl", () => {
  it("accepts https links on the right host", () => {
    expect(isAllowedBookingUrl("irctc", "https://www.irctc.co.in/nget/train-search")).toBe(true);
    expect(isAllowedBookingUrl("uber", "https://m.uber.com/looking?drop=x")).toBe(true);
  });

  it("rejects plain http, look-alike hosts and junk", () => {
    expect(isAllowedBookingUrl("irctc", "http://www.irctc.co.in/")).toBe(false);
    expect(isAllowedBookingUrl("irctc", "https://irctc.co.in.evil.example/")).toBe(false);
    expect(isAllowedBookingUrl("redbus", "https://www.irctc.co.in/")).toBe(false);
    expect(isAllowedBookingUrl("ola", "not a url")).toBe(false);
  });
});
