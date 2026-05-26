import { BET_TIERS, maxUnlockedBet, nextLockedTier } from "./BetSelector";

describe("BetSelector tiers", () => {
  it("only unlocks the base tiers at 0 points", () => {
    expect(maxUnlockedBet(0)).toBe(10);
  });

  it("unlocks the 25-chip tier at 50 points", () => {
    expect(maxUnlockedBet(50)).toBe(25);
    expect(maxUnlockedBet(49)).toBe(10);
  });

  it("reports the next locked tier", () => {
    expect(nextLockedTier(0)?.amount).toBe(25);
    expect(nextLockedTier(100)?.amount).toBe(50);
    const top = BET_TIERS[BET_TIERS.length - 1];
    expect(nextLockedTier(top.unlockPoints)).toBeNull();
  });

  it("exposes monotonic tier amounts and thresholds", () => {
    for (let i = 1; i < BET_TIERS.length; i++) {
      expect(BET_TIERS[i].amount).toBeGreaterThan(BET_TIERS[i - 1].amount);
      expect(BET_TIERS[i].unlockPoints).toBeGreaterThanOrEqual(
        BET_TIERS[i - 1].unlockPoints,
      );
    }
  });
});
