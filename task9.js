//Task # 9
let color=["red","blue","green"];
document.writeln(`<div> <h1>Task # 9</h1><br>
    <h1>Display Color
    </h1><ul><li>${color[0]}</li>
    <li>${color[1]}</li>
    <li>${color[2]}</li><ul></div>`);    
    let usercolor=prompt("Enter Color Name Bigning to the Array");
    color.unshift(usercolor);
    document.writeln(`<div><ul><li>${color[0]}</li>
    <li>${color[1]}</li>
    <li>${color[2]}</li>
    <li>${color[3]}</li><ul></div>`);    
    let usercolorend=prompt("Enter Color Name at the End of Array");
    color.push(usercolorend);
        document.writeln(`<div><ul><li>${color[0]}</li>
    <li>${color[1]}</li>
    <li>${color[2]}</li>
    <li>${color[3]}</li>
    <li>${color[4]}</li><ul></div>`);    
    color.unshift("Black");
    color.unshift("Dark Green");
            document.writeln(`<div><ul><li>${color[0]}</li>
    <li>${color[1]}</li>
    <li>${color[2]}</li>
    <li>${color[3]}</li>
    <li>${color[4]}</li>
    <li>${color[5]}</li>
    <li>${color[6]}</li><ul></div>`);    