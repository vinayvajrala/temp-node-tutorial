const arr1 = [
  { id: 1, value: "james", age: 45, type: "male" },
  { id: 2, value: "momo", age: 36, type: "male" },
  { id: 3, value: "eric", age: 23, type: "male" },
  { id: 5, value: "emily", age: 65, type: "female" },
  { id: 6, value: "emma", age: 26, type: "female" },
];

const arr2 = [
  { id: 2, value: "win" },
  { id: 6, value: "emma" },
];

const arr3 = [4, 5, 1];

const filter = arr1.filter((i) => {
  return arr2.find((j) => j.id === i.id);
});

console.log(filter);
