let input1 = document.getElementById("first");
let button = document.getElementById("111");
let result = document.getElementById("result");
let tablecontainer = document.getElementById("222");
let rewrite = document.getElementById("fullmsg");
let table = document.getElementById("statistics");

button.addEventListener("click", async () => {
  console.log(JSON.stringify({ message: input1.value }));
  let data = await fetch("http://localhost:8000/airesponse", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: input1.value }),
  });
  data = await data.json();
  data = JSON.parse(data);
  console.log(data);
  let table = document.createElement("table");
  table.style.border = "1px solid black";
  table.innerHTML = `
<tr>
<th> Hate message</th>
<th> Rewritten message </th>
<th> Level of intensity </th>
<th> Reason </th>
</tr>`;
  data.harmfulMessages.forEach((element) => {
    console.log(element);
    let row = document.createElement("tr");
    row.innerHTML = ` <td>${element.phrase}</td>
    <td>${element.alternatePhrase}</td>
   <td> ${element.level}</td>
<td> ${element.reason} </td>`;
    table.appendChild(row);
  });
  tablecontainer.appendChild(table);
  rewrite.innerHTML = data.rewrittenMessage;
  let totalwords = input1.value.split(/\s+/).filter(Boolean).length
  let harmfulwords = data.harmfulMessages? data.harmfulMessages.reduce((sum,message)=>sum+message.phrase.split(/\s+/).length,0):0
  console.log(totalwords)
  console.log(harmfulwords)
  localStorage.setItem("dailystats",JSON.stringify({
    totalwords,harmfulwords
  }))
  displaydailystats()
});
document.addEventListener("DOMContentLoaded",()=>{
    displaydailystats()
})


function displaydailystats(){
let dailystats = JSON.parse(localStorage.getItem("dailystats"))
    console.log(dailystats)
    table.innerHTML= `<tr> <th>total words</th><th> harmful words</th></tr>
    <tr> <td>${dailystats.totalwords}</td> <td> ${dailystats.harmfulwords}</td></tr>`
}
