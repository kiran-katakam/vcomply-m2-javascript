import assert from 'node:assert/strict';

const students = [
  { name: 'Ravi', marks: 72 },
  { name: 'Sara', marks: 35 },
  { name: 'John', marks: 90 },
];

const passed = students.filter(student => student.marks >= 40).map(student => student.name);
const average = students.reduce((sum, student) => sum + student.marks, 0) / students.length;
const ranked = [...students].sort((left, right) => right.marks - left.marks);
const graded = students.map(student => ({
  ...student,
  grade: student.marks >= 80 ? 'A' : student.marks >= 60 ? 'B' : student.marks >= 40 ? 'C' : 'F',
}));

assert.deepEqual(passed, ['Ravi', 'John']);
assert.deepEqual(students.map(student => student.name), ['Ravi', 'Sara', 'John']);
assert.ok(students.every(student => !Object.hasOwn(student, 'grade')));
console.log('Passed:', passed.join(', '));
console.log('Class average:', average.toFixed(2));
console.table(ranked);
console.table(graded);
