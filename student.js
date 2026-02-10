function generateReport(){

    const student={
        name:document.getElementById("name").value,
        classNmae:document.getElementById("class").value,

        marks:[
            Number(document.getElementById("m1").value),
            Number(document.getElementById("m2").value),
            Number(document.getElementById("m3").value)
        ],

        getTotal(){
            return this.marks.reduce((sum,m)=> sum+m,0);
        },

        getGrade(){
            let avg=this.getTotal()/this.marks.length;

            if(avg>=80){
                return "A";
            }else if(avg>=60){
                return "B";
            }else if(avg>=40){
                return "C";
            }else{
                return "Fail";
            }
        }
    };


    const {name,className}=student;
    const total=student.getTotal();
    const grade=student.getGrade();


    document.getElementById("result").innerHTML=`
    <p><b>Name:</b> ${name}</p>
     <p><b>Class:</b> ${className}</p> 
      <p><b>Total:</b> ${total}</p>
     <p><b>Grade:</b> ${grade}</p>
    `
}