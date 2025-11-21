async function loadSheet() {
    const sheetId = "1UXyzlgExcWtDp3X8eYIhPJXZ2CvT5SsY-A8JrKyf5zk";
    const apiKey = "AIzaSyDIhzlZnBtwxUB49Ph37ZCzJ5fvN_Sw_MI";
    const range = "Sheet1!A1:E100";   // <-- adjust range as needed

    const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?key=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    
    
    const table = document.getElementById("sheetTable");
    
    
    data.values.forEach((row, rowIndex) => {
        const tr = document.createElement("tr");
            row.forEach(cell => {
                const tag = rowIndex === 0 ? "th" : "td";
                const td = document.createElement(tag);
                td.textContent = cell;
                tr.appendChild(td);
            });
        table.appendChild(tr);
    });
}
renderSheet();