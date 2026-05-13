// Default prices in $/M tokens (Claude Sonnet 4 official pricing)
export const DEFAULT_PRICES = {
  input: 3.00,
  output: 15.00,
  cacheCreate: 3.75,
  cacheRead: 0.30,
};

export function calcCost(tokens, prices) {
  return (
    tokens.input        * prices.input        / 1_000_000 +
    tokens.output       * prices.output       / 1_000_000 +
    tokens.cacheCreate  * prices.cacheCreate  / 1_000_000 +
    tokens.cacheRead    * prices.cacheRead    / 1_000_000
  );
}

export function emptyTokens() {
  return { input: 0, output: 0, cacheCreate: 0, cacheRead: 0 };
}

export function addUsage(target, usage) {
  target.input       += usage.input_tokens                  ?? 0;
  target.output      += usage.output_tokens                 ?? 0;
  target.cacheCreate += usage.cache_creation_input_tokens   ?? 0;
  target.cacheRead   += usage.cache_read_input_tokens       ?? 0;
}
