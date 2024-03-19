import React from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Styled from 'styled-components'
import Colors from "./../../Utilities/Styles/Colors";
import Download from "./../../Utilities/Images/Overview/Download.svg"


const DownloadPDF = ({ targetElementId }) => {
    const handleDownload = () => {
        let targetElement = document.getElementById(targetElementId);

        if (!targetElement) {
            console.error(`Element with id ${targetElementId} not found.`);
            return;
        }

        html2canvas(targetElement)
        .then((canvas) => {
            let imgData = canvas.toDataURL('image/png');
            let imgWidth = 210; // A4 width in mm
            let pageHeight = 297; // A4 height in mm
            let imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;
            let position = 20;

            const createPDF = () => {
                let pdf = new jsPDF('p', 'mm', 'a4');
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
                while (heightLeft >= 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;
                }
                pdf.save('Reservation_Management_System(Reservation Details).pdf');
            };

            createPDF();
        });
    };

    return (
        <button 
            className='btn me-2' 
            onClick={handleDownload}
        >
            <img src={Download} alt="" className='downloadIcon'/>
            <span className='ms-2'>Download</span> 
        </button>
    );
};

export default DownloadPDF;

