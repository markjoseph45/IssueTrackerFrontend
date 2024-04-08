import React, {useState, useEffect} from 'react'
import * as XLSX from 'xlsx'
import { connect } from 'react-redux';

const ExcelReport = ({allHaveVal, title, props}) => {
    const [allHaveValue, setAllHaveValue] = useState(allHaveVal)
    const { monitoringTableData } = props
    
    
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
            disabled={!monitoringTableData.length}
        >Download
        </button>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        activeOffice: state.shared.activeOffice,
        monitoringTableData: state.admin_monitoring.monitoringData.monitoringTableData,
        seatLocationList: state.seats.seatLocationList,
    }
}

const mapDispatchToProps = (dispatch) => {
    return {
        // MONITORING_DATA: (data) => dispatch({
        //     type: "MONITORING_DATA",
        //     payload: data
        // }),

    }
}

// export default ExcelReport
export default connect(mapStateToProps, mapDispatchToProps)(ExcelReport)