//T ask # 1
let studentname=[];
//task # 2
//let studentArray;
//studentname= new studentArray();
//task # 3
 studentname=["Shagufta","Haiqa","Nabiha"]; 
//task # 4
let studentnumber=[1,2,3,4,5];
//task # 5
let boolen =["true","false"];
//Task # 6
let numberandname=["shagufta","erum",5,7];
//task # 7
let qualification=["SSC","HSC","BSC","BS","B.COM","MS","M.Phile","PH.D"];
document.writeln(`<div>
    <h1>Task # 7</h1><br>
    <h1>Qualification</h1>
    <br><br>
    <ul>
    <li>1) ${qualification[0]}</li>
    <li>2) ${qualification[1]}</li>
    <li>3) ${qualification[2]}</li>
    <li>4) ${qualification[3]}</li>
    <li>5) ${qualification[4]}</li>
    <li>6) ${qualification[5]}</li>
    <li>7) ${qualification[6]}</li>
    <li>8) ${qualification[7]}</li>
    </ul></div>`)
    //task # 8
let studentscores=[320,230,480,120];
let per0=studentscores[0]/500 *100;
let per1=studentscores[1]/500 *100;
let per2=studentscores[2]/500 *100;
    document.writeln(`<div><h1>Task # 8</h1><br>
        <h1> Students Score</h1>
    Score of ${studentname[0]} is ${studentscores[0]},Persentage:${per0}% <br>
    Score of ${studentname[1]} is ${studentscores[1]},Persentage:${per1}%<br> 
    Score of ${studentname[2]} is ${studentscores[2]},Persentage:${per2}% 
    </div>`)
document.writeln(`<h1><a href="task9.html">Task # 9</h1></a>`)

    //Task # 10
    
    document.writeln(`<div>
        <h1>Task # 10</h1><br>Scores of Student: 
        ${studentscores} <br>
        Sorted Scores of Student:${studentscores.sort()}</div>`);
        //Task # 11
        let cities=["Karachi","Lahore","Islamabad","Queta","Peshawe",];
        document.writeln(`<div><h1>Task # 11</h1><br>Cities List: <br> ${cities}
            <br><br>Selected Cities List:<br>${cities.splice(2,2)} </div>`);
//Task # 12
let cat =["this ","is ","my ","cat"];
document.writeln(`<div><h1>Task # 12</h1><br>
    Arry:<br>${cat}<br><br>
    String:<br>
    ${cat.join(``)}</div>`);
//Task # 13
let devices=["Keybord","Mouse","Moniter","Printer"];
document.writeln(`<div><h1>Task # 13</h1><br>Devices:<br>${devices}<br><br>
    Out: <br>${devices[0]}<br>
    Out: <br>${devices[1]}<br>
    Out: <br>${devices[2]}<br>
    Out: <br>${devices[3]}<br></div>`);
//Task # 14
document.writeln(`<div><h1>Task # 14</h1><br>Devices:<br>${devices}<br><br>
    Out: <br>${devices[3]}<br>
    Out: <br>${devices[2]}<br>
    Out: <br>${devices[1]}<br>
    Out: <br>${devices[0]}<br></div>`);
//Task # 15
let phonmanufature=["Apple","Samsung","Motorola", "Nokia", "Sony & Haier"];
document.writeln(`<div><h1>Task # 15</h1><br>Mobile Manufaturer:<br> ${phonmanufature}
    <select>
    <option>${phonmanufature[0]}</option>
    <option>${phonmanufature[1]}</option>
    <option>${phonmanufature[2]}</option>
    <option>${phonmanufature[3]}</option>
    </select>
    </div>`)
//document.writeln(studentname);
//studentname.splice(2,2,"osama","ahmad");
//document.writeln(studentname);

//document.writeln(studentscores);
//studentscores.sort();
//document.writeln(studentscores);
//let cat1=cat.join(``);
//document.writeln(cat1)
