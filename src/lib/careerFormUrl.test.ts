import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCareerFormUrl, siteConfig } from '../config/siteConfig';

test('buildCareerFormUrl replaces ROLE_PLACEHOLDER with URL-encoded role title', () => {
  const url = buildCareerFormUrl('Android Systems Engineer (Java / Accessibility)');
  assert.ok(!url.includes('ROLE_PLACEHOLDER'));
  assert.ok(
    url.startsWith(
      'https://docs.google.com/forms/d/e/1FAIpQLSeFViamVz7IIgXvg3dSbvlBXFmMDhgUZGLZFBJIlEUGKtoe4w/viewform?usp=pp_url&entry.2014140326='
    )
  );
  assert.ok(
    url.endsWith(encodeURIComponent('Android Systems Engineer (Java / Accessibility)'))
  );
});

test('buildCareerFormUrl encodes General Application cleanly', () => {
  const url = buildCareerFormUrl('General Application');
  assert.ok(url.endsWith('entry.2014140326=General%20Application'));
});

test('siteConfig contains exact live contact and careers emails', () => {
  assert.equal(siteConfig.brand.contactEmail, 'info.copycat.app@gmail.com');
  assert.equal(siteConfig.careers.contactEmail, 'careers.copycat@gmail.com');
});

test('siteConfig enforces Coming Soon state without fake APK links and concise 6-link navbar with Guide', () => {
  assert.equal(siteConfig.product.apkDownloadUrl, '');
  assert.equal(siteConfig.product.apkSha256, '');
  assert.equal(siteConfig.navigation.links.length, 6);
  assert.equal(
    siteConfig.navigation.links.some((link) => link.route === 'guide' && link.href === '#guide'),
    true
  );
  assert.equal(siteConfig.pricing.tiers[0].badge, 'Coming Soon');
});

