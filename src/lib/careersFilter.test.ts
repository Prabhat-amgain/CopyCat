import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import { filterCareerRoles } from './careersFilter';

test('filterCareerRoles returns all roles when both filters are All', () => {
  const result = filterCareerRoles(siteConfig.careers.roles, 'All', 'All');
  assert.equal(result.length, siteConfig.careers.roles.length);
});

test('filterCareerRoles filters by department accurately', () => {
  const result = filterCareerRoles(siteConfig.careers.roles, 'Design', 'All');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'product-designer');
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
