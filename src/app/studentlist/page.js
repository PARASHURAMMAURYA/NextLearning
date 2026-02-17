import Link from "next/link";

export default function AboutStudent() {
  const students = [
    { id: "1", name: "Rahul" },
    { id: "2", name: "Amit" },
    { id: "3", name: "Priya" },
    { id: "4", name: "Neha" },
  ];

  // const data = "hello";
  // console.log(data.split(""));

  // const arr = [];
  // for(let i=0;i<data.length;i++){
  //   arr.push(data[i]);
  // }
  // console.log(arr)

  return (
    <div>
      <h2>Students List</h2>

      {students.map((student) => (
        <div
          key={student.id}
          style={{ display: "flex", justifyContent: "center" }}
        >
          <Link href={`/studentlist/${student.id}`}>{student.name}</Link>
        </div>
      ))}
    </div>
  );
}
