import assert from 'node:assert/strict';
import test from 'node:test';
import { designOptions, emptyQuote, featureOptions, packagePrices, projectTypes, startingPrices } from '../src/lib/quote-options.ts';
import { estimate, parseQuote, profitabilityFloor, publicEstimate } from '../src/lib/server/quote-pricing.ts';

const pages = (n) => ({ pages: ['home'], otherPages: n - 1 });
const quote = (change) => ({ ...emptyQuote, design: 'template', ...change });
const run = (change) => estimate(quote(change));
const range = (change) => [run(change).min, run(change).max];
const website = (project, n, change) => {
  const result = run({ project, ...pages(n), ...change });
  return [result.package, result.min];
};

test('exact minimum, maximum rounded up to 50', () => {
  assert.deepEqual(range({ project: 'landing' }), [890, 1100]);
  assert.deepEqual(range({ project: 'corporate', ...pages(5), features: ['cms', 'seo'] }), [1990, 2500]);
  assert.deepEqual(range({ project: 'corporate', ...pages(5), languages: 2, features: ['cms', 'seo'] }), [2490, 3150]);
  assert.deepEqual(range({ project: 'corporate', design: 'custom' }), [4490, 5650]);
  assert.deepEqual(range({ project: 'ecommerce' }), [4490, 5850]);
  assert.deepEqual(range({ project: 'corporate', ...pages(5), features: ['shop', 'payments'], payments: 'checkout' }), [4490, 5850]);
});

test('page limits move a website to the next package', () => {
  assert.deepEqual(website('landing', 3), ['basic', 890]);
  assert.deepEqual(website('landing', 4), ['basic', 1010]);
  assert.deepEqual(website('landing', 5), ['basic', 1130]);
  assert.deepEqual(website('landing', 6), ['standard', 1990]);
  assert.deepEqual(website('corporate', 7), ['standard', 1990]);
  assert.deepEqual(website('corporate', 8), ['standard', 2110]);
  assert.deepEqual(website('corporate', 10), ['standard', 2350]);
  assert.deepEqual(website('corporate', 11), ['premium', 4490]);
  assert.deepEqual(website('corporate', 15), ['premium', 4490]);
  assert.deepEqual(website('corporate', 16), ['premium', 4610]);
  assert.deepEqual(website('corporate', 25), ['premium', 5690]);
  assert.notEqual(run({ project: 'corporate', ...pages(25) }).max, null);
  assert.equal(run({ project: 'corporate', ...pages(26) }).max, null);
});

test('design decides the smallest package', () => {
  assert.deepEqual(website('landing', 1, { design: 'provided' }), ['basic', 890]);
  assert.deepEqual(website('landing', 1, { design: 'adapted' }), ['standard', 1990]);
  assert.deepEqual(website('landing', 1, { design: 'custom' }), ['premium', 4490]);
  assert.deepEqual(website('corporate', 5, { design: 'custom', languages: 2, features: ['cms', 'seo', 'newsletter'] }), ['premium', 4490]);
});

test('ranges only for websites and the standard shop', () => {
  const from = (change, min) => assert.deepEqual(range(change), [min, null]);
  from({ project: 'webapp' }, 6990);
  from({ project: 'software' }, 12990);
  from({ project: 'webmobile' }, 14990);
  from({ project: 'mobile', mobile: 'pwa' }, 2990);
  from({ project: 'mobile', mobile: 'single' }, 5990);
  from({ project: 'mobile', mobile: 'cross' }, 7990);
  from({ project: 'mobile', mobile: 'native' }, 12990);
  from({ project: 'ecommerce', shop: 'advanced' }, 7990);
  from({ project: 'corporate', features: ['custom'] }, 1990);
  from({ project: 'corporate', features: ['integrations'] }, 2490);
});

test('features move a website to the right category', () => {
  const category = (change) => run({ project: 'corporate', ...change }).category;
  assert.equal(category({ features: ['shop'] }), 'shop');
  assert.equal(category({ features: ['shop', 'accounts', 'admin'] }), 'shop');
  assert.equal(category({ features: ['accounts'] }), 'software');
  assert.equal(category({ features: ['admin'] }), 'software');
  assert.equal(category({ features: ['booking'], booking: 'own' }), 'software');
  assert.equal(category({ features: ['booking'] }), 'website');
  assert.equal(category({ features: ['payments'], payments: 'checkout' }), 'website');
  assert.equal(category({ features: [] }), 'website');
  assert.equal(run({ project: 'mobile', mobile: 'pwa', features: ['accounts'] }).notice, 'webapp');
});

test('a dashboard brings the accounts it depends on, charged once', () => {
  const alone = run({ project: 'webapp', features: ['admin'] });
  assert.ok(alone.lines.some((line) => line.id === 'accounts'));
  assert.equal(alone.min, run({ project: 'webapp', features: ['accounts', 'admin'] }).min);
});

test('included features are not charged', () => {
  const shop = run({ project: 'ecommerce', features: ['payments', 'accounts', 'admin'], payments: 'checkout' });
  assert.equal(shop.min, 4490);
  assert.equal(run({ project: 'corporate', features: ['cms', 'newsletter', 'seo'] }).min, 1990);
});

test('any combination: valid range, same price in any order, never cheaper with more', () => {
  for (const project of projectTypes) {
    for (const design of designOptions) {
      for (const n of [1, 5, 6, 10, 11, 25, 41]) {
        for (let mask = 0; mask < 1 << featureOptions.length; mask += 5) {
          const features = featureOptions.filter((_, i) => mask & (1 << i));
          const state = quote({ project, design, mobile: 'pwa', payments: 'checkout', booking: 'own', languages: 2, ...pages(n), features });
          const { min, max } = estimate(state);
          assert.ok(min >= startingPrices[project] && (max === null || max >= min));
          assert.equal(estimate({ ...state, features: [...features].reverse() }).min, min);
          assert.ok(estimate({ ...state, otherPages: n }).min >= min);
          assert.ok(estimate({ ...state, languages: 3 }).min >= min);
          for (const feature of featureOptions) {
            // A shop already includes accounts and a dashboard, so it can cost less than building them
            if (features.includes(feature) || feature === 'shop') continue;
            assert.ok(estimate({ ...state, features: [...features, feature] }).min >= min, [project, design, n, features, feature].join(' '));
          }
        }
      }
    }
  }
});

test('starting prices match the estimates', () => {
  for (const project of projectTypes) assert.equal(estimate({ ...emptyQuote, project }).min, startingPrices[project]);
  assert.deepEqual(packagePrices, { basic: 890, standard: 1990, premium: 4490 });
});

test('the browser never gets single prices', () => {
  const result = publicEstimate(quote({ project: 'corporate', features: ['cms', 'chat', 'custom'] }));
  assert.deepEqual(result, { min: 2140, max: null, notice: null, package: 'standard', features: { cms: 'included', chat: 'added', custom: 'request' } });
});

test('profitability floor applies only with real costs', () => {
  const costs = { hours: 35, hourlyCost: 45, collaborators: 400, otherDirect: 0, overheadRate: 0.15, targetMargin: 0.35 };
  assert.equal(profitabilityFloor(costs), 3495);
  assert.equal(estimate(quote({ project: 'landing' }), costs).min, 3495);
  assert.equal(run({ project: 'landing' }).min, 890);
});

test('invalid input is rejected', () => {
  const valid = quote({ project: 'corporate' });
  assert.deepEqual(parseQuote({ ...valid, price: 1 }), valid);
  for (const change of [
    { otherPages: -1 }, { otherPages: NaN }, { otherPages: 1.5 }, { otherPages: 41 }, { languages: 0 }, { languages: '2' },
    { project: 'x' }, { project: null }, { features: ['cms', 'cms'] }, { features: ['toString'] }, { pages: 'home' }, { shop: undefined },
  ]) assert.equal(parseQuote({ ...valid, ...change }), null, JSON.stringify(change));
  for (const input of [null, 'x', 5, []]) assert.equal(parseQuote(input), null);
});
