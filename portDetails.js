const portDetails = [
  {
    nodeName: "vinay",
    portName: "PORT7",
  },
  {
    nodeName: "uday",
    portName: "PORT2",
  },
  {
    nodeName: "karthik",
    portName: "PORT3",
  },
  {
    nodeName: "sanjay",
    portName: "PORT4",
  },
  {
    nodeName: "swami",
    portName: "PORT1",
  },
];

const portConfis = [
  {
    portOrder: 3,
    portName: "psk3",
  },
  {
    portOrder: 4,
    portName: "rc4",
  },
  {
    portOrder: 5,
    portName: "pk5",
  },
  {
    portOrder: 2,
    portName: "PORT2",
  },
  {
    portOrder: 6,
    portName: "sk6",
  },
  {
    portOrder: 1,
    portName: "PORT1",
  },
];

console.log(new Map(portDetails.map((item) => [item.portName, item])), "mappp");

const sortedPortConfis = portConfis.sort((a, b) => {
  return a.portOrder - b.portOrder;
});

// console.log(
//   portDetails.filter((i) => {
//     return sortedPortConfis.find((j) => {
//       return j.portName === i.portName;
//     });
//   }),
// );

const result = sortedPortConfis
  .map((j) => {
    return portDetails.find((i) => i.portName === j.portName);
  })
  .filter(Boolean);

console.log(result, "result");
