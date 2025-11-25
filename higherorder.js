const processStudents = (students) => {
  const filteredStudents = students.filter(student => student.marks > 60);

  const sortedStudents = filteredStudents.sort((a, b) => b.marks - a.marks);

  const studentNames = sortedStudents.map(student => student.name);

  return studentNames;
};

const input = [
  {"name": "Alice", "marks": 58},
  {"name": "Bob", "marks": 85},
  {"name": "Charlie", "marks": 92},
  {"name": "David", "marks": 45},
  {"name": "Erica", "marks": 76},
  {"name": "Frank", "marks": 63},
  {"name": "Grace", "marks": 89},
  {"name": "Hannah", "marks": 95},
  {"name": "Ian", "marks": 54},
  {"name": "Jack", "marks": 79},
  {"name": "Kate", "marks": 67},
  {"name": "Leo", "marks": 80},
  {"name": "Mia", "marks": 31},
  {"name": "Nathan", "marks": 72},
  {"name": "Olivia", "marks": 82}
];
console.log(input);