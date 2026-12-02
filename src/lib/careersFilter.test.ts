import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import { filterCareerRoles } from './careersFilter';

test('filterCareerRoles returns all roles when both filters are All', () => {
  const result = filterCareerRoles(siteConfig.careers.roles, 'All', 'All');
  assert.equal(result.length, siteConfig.careers.roles.length);
});

test('filterCareerRoles filters by department accurately', () => {
  const designRoles = filterCareerRoles(siteConfig.careers.roles, 'Design', 'All');
  assert.equal(designRoles.length, 2);
  assert.deepEqual(
    designRoles.map((role) => role.id),
    ['product-designer', 'content-graphics-creator']
  );

  const legalRoles = filterCareerRoles(siteConfig.careers.roles, 'Legal', 'All');
  assert.equal(legalRoles.length, 1);
  assert.equal(legalRoles[0].id, 'legal-licensing-specialist');

  const hrRoles = filterCareerRoles(siteConfig.careers.roles, 'People & HR', 'All');
  assert.equal(hrRoles.length, 1);
  assert.equal(hrRoles[0].id, 'hr-manager');

  const fullTimeEngRoles = filterCareerRoles(
    siteConfig.careers.roles,
    'Android Engineering',
    'Full-Time'
  );
  assert.deepEqual(
    fullTimeEngRoles.map((role) => role.id),
    [
      'android-systems-engineer',
      'tech-lead',
      'java-developer-remote',
      'ai-assisted-coder',
    ]
  );
});

test('filterCareerRoles filters by both department and employment type', () => {
  const result = filterCareerRoles(
    siteConfig.careers.roles,
    'Android Engineering',
    'Internship'
  );
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'cv-ocr-intern');
});

test('filterCareerRoles returns empty array when combination has no match', () => {
  const result = filterCareerRoles(siteConfig.careers.roles, 'Growth', 'Internship');
  assert.equal(result.length, 0);
});
