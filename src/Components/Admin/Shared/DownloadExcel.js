import React, {useState, useEffect} from 'react'
import * as XLSX from 'xlsx'

const ExcelReport = ({allHaveVal, title}) => {
    const [allHaveValue, setAllHaveValue] = useState(allHaveVal)

    useEffect(() => {
        setAllHaveValue(allHaveVal)
    }, [allHaveVal])
    
    const handleDownload = () => {
        let table = document.getElementById('table__data');
        let headers = table.querySelectorAll('th');
        // Convert table to workbook
        let file = XLSX.utils.table_to_book(table);
        // Access the first sheet
        let ws = file.Sheets[file.SheetNames[0]];
        // Add bold style to header cells
        headers.forEach(header => {
            let cell_ref = XLSX.utils.encode_cell({ r: 0, c: header.cellIndex });
            let header_style = ws[cell_ref + "_s"] || {};
            header_style.font = { bold: true };
            ws[cell_ref + "_s"] = header_style;
        });
        // Auto-size columns
        XLSX.utils.sheet_add_aoa(ws, [[]], { origin: -1 });
        ws['!cols'] = Array.from({length: 10}, () => ({width: 10}))
        // Save the file
        XLSX.writeFile(file, title + ".xlsx");
    }

    return (
        <button 
            type='button'
            className='btn download__btn'
            id='download__btn'
            onClick={handleDownload}
            disabled={!allHaveValue}
        >Download
        </button>
    )
}

export default ExcelReport
