console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

const fullName = "นายผดุงศักดิ์ งามแจ่ม";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

//ระกาศตัวแปรเก็บข้อมูลของตนเอง โดยเลือกใช้ let หรือ const
//ข้อความที่แสดงใน Console คือ ฉันชื่อ ชื่อของฉัน กำลังศึกษาปีที่ 1 (แทน ชื่อของฉัน ด้วยชื่อจริงของนิสิต) ตัวแปรที่ค่าไม่เปลี่ยนใช้ const ส่วน yearsOfStudy ที่อาจเปลี่ยนในภายหลังใช้ let
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}
//ฟังก์ชัน getGrade(score) ที่รับคะแนนเป็น parameter แล้ว return ตัวอักษรเกรดตามเงื่อนไข

console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}
//ใช้ for loop วนซ้ำ array favoriteSubjects ที่ประกาศไว้ในขั้นตอนที่ 2 แสดงผลลัพธ์พร้อมลำดับที่ใน Console เขียนต่อท้ายใน script.js (favoriteSubjects.length คือจำนวนสมาชิกใน array และ favoriteSubjects[i] คือสมาชิกตำแหน่งที่ i โดยตำแหน่งแรกคือ 0)