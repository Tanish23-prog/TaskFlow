import test from 'node:test';
import assert from 'node:assert/strict';
import { dateKey, isOverdue, readTasks, selectTasks } from '../src/utils/taskHelpers.js';

const tasks = [
  { id: '1', title: 'Review design', priority: 'High', dueDate: '2026-01-01', completed: false, category: 'Design' },
  { id: '2', title: 'Review notes', priority: 'Low', dueDate: '2026-01-03', completed: true, category: 'Work' },
  { id: '3', title: 'Plan meeting', priority: 'Medium', dueDate: '', completed: false, category: 'Work' },
];
const defaults = { search: '', status: 'All', priority: 'All', sort: 'Due date' };

test('search and filters combine without mutating the original collection', () => {
  assert.deepEqual(selectTasks(tasks, { ...defaults, search: ' review ', status: 'Pending', priority: 'High' }).map(t => t.id), ['1']);
  assert.deepEqual(selectTasks(tasks, { ...defaults, sort: 'Priority' }).map(t => t.id), ['1', '3', '2']);
  assert.deepEqual(selectTasks(tasks, defaults).map(t => t.id), ['1', '2', '3']);
  assert.deepEqual(tasks.map(t => t.id), ['1', '2', '3']);
});
test('overdue applies only to pending tasks with a past due date', () => {
  assert.equal(dateKey(new Date(2026, 0, 2)), '2026-01-02');
  assert.equal(isOverdue({ completed: true, dueDate: '2000-01-01' }), false);
  assert.equal(isOverdue({ completed: false, dueDate: '' }), false);
  assert.equal(isOverdue({ completed: false, dueDate: '2000-01-01' }), true);
});
test('storage handles invalid data and preserves an intentionally empty workspace', () => {
  const original = globalThis.localStorage;
  try {
    globalThis.localStorage = { getItem: () => '{broken' };
    assert.deepEqual(readTasks(), []);
    globalThis.localStorage = { getItem: () => '[]' };
    assert.deepEqual(readTasks(), []);
    globalThis.localStorage = { getItem: () => JSON.stringify([...tasks, null, { title: 'invalid' }]) };
    assert.equal(readTasks().length, 3);
    globalThis.localStorage = { getItem: () => { throw new Error('Unavailable'); } };
    assert.deepEqual(readTasks(), []);
  } finally { globalThis.localStorage = original; }
});
