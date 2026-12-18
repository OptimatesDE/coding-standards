#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HEADER = '<!-- Generated from @optimates-de/coding-standards. Do not edit: change the rules in https://github.com/OptimatesDE/coding-standards and update the package. -->\n\n';

const [command, target] = process.argv.slice(2);

if (!['sync', 'check'].includes(command) || !target) {
    console.error('Usage: coding-standards <sync|check> <target file>');
    process.exit(2);
}

const source = fileURLToPath(new URL('../resources/boost/guidelines/core.md', import.meta.url));
const expected = HEADER + readFileSync(source, 'utf8');

if (command === 'sync') {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, expected);
    console.log(`✓ ${target} written from the installed coding standards.`);
    process.exit(0);
}

if (!existsSync(target) || readFileSync(target, 'utf8') !== expected) {
    console.error(`✗ ${target} differs from the installed coding standards. Run "coding-standards sync ${target}" and commit the result.`);
    process.exit(1);
}

console.log(`✓ ${target} matches the installed coding standards.`);
