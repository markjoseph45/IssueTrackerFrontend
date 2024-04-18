import React, {useState, useEffect} from 'react'
import * as XLSX from 'xlsx'
import { connect } from 'react-redux';
import Download from './../../Utilities/Images/Homepage/Icons-Outline-Download.svg'
import moment from "moment";

const ExcelReport = (props) => {
    // const [allHaveValue, setAllHaveValue] = useState(allHaveVal)
    const { 
         
        title,
        historyDownloadData
    } = props
    

    const handleDownload = () => {

        const filteredData = historyDownloadData.map(entry => {
            return {
                "Reference No.": entry.BookingRefNo,
                "Type": entry.BookingTypeDesc,
                "Date": entry.ReqDate,
                "Start Time": (entry.ReqTimeIn == null) ? '' : moment(`${entry.ReqDate} ${entry.ReqTimeIn}`).format('hh:mm A') ,
                "End Time":  (entry.ReqTimeIn == null) ? '' : moment(`${entry.ReqDate} ${entry.ReqTimeOUt}`).format('hh:mm A'),
                "Status": entry.BookingStatus
            };
        });

        // Create a new workbook
        let wb = XLSX.utils.book_new();
        // Convert JSON data to worksheet
        let ws = XLSX.utils.json_to_sheet(filteredData);
        // Add worksheet to workbook
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
        // Save the file
        XLSX.writeFile(wb, title + '.xlsx');
    }

    return (
        <button 
            className='btn'
            onClick={handleDownload}
        >
            <img src={Download} alt="" className='me-3' />
            Download all
        </button>
    )
}


const mapStateToProps = (state, ownProps) => {
    return {
        historyDownloadData: state.shared.historyListDownload,
        
    }
}

const mapDispatchToProps = (dispatch) => {
    return {

    }
}
export default connect(mapStateToProps, mapDispatchToProps)(ExcelReport)