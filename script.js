function updateRow(row) {
    const pIndices=[2,4,6,8,10,12]; // p column presesnce where empty means absent 
    const paIndices=[3,5,7,9,11,13]; // participation
    let absences= 0 ;
    for (let i of pIndices) {
        //find the button inside the cell at index i 
        const btn = row.cells[i].querySelector('button');
        // trim () removes extra spaces if empty count as absences
         if (btn.textContent.trim() == '') {
            absences++;
         }
    }
    let participation=0;
    for (let i of paIndices) {
        const btn =row.cells[i].querySelector('button')
        if (btn.textContent.trim() ==='✅' ) {
            participation++;
        }
    }
    // update the absences cell index 14 with the count 
    row.cells[14].textContent=absences+'Abs';

     // update the participation cell index 15 withthe count 
    row.cells[15].textContent=participation+'Par';

    // set the background color based on the absences 
    let color;
    if ( absences < 3) {
        color='#B4DEBD';

    } else if ( absences <=4 ) {
        color='#FFFD8F'
    } else {
        color='#BF092F'
    }
    // apply the color to the entire row 
    row.style.backgroundColor = color;
    
    // determine the message based on abscences and participations

    let msg;
    if(absences>=5) {
        msg='Excluded ,too many absences, You need to participate more.';
    } else if(absences>=3) {
        msg='Warning,attendance low , You need to participate more.';
    } else {
        // coodattendance 
        // checkparticipation 
        if (participation>=4) { 
        msg='Good attendance , Excellent participation.';
        } else {
            msg='Good attendance , You need to  participate more.';
        }
    }
 // update the message cell index 16
 row.cells[16].textContent=msg;
 
}

    function toggleX(button) {
        if(button.textContent.trim()===""){
         button.textContent="✅";
        } else {
            button.textContent="";
         }
         // find the closest <tr> the ro containg this btton 
         const row=button.closest('tr');
         updateRow(row);
        }

        document.addEventListener('DOMContentLoaded', function(){
            // find all <tr> rows in table 
            const allROW=document.querySelectorAll('table tr');
            const dataRows = Array.from(allRows).filter(row =>
                row.cells[0] && row.cells[0].tagName === 'TD'
            );
            dataRows.forEach(updateRow);
        });


     
    
    
    
    
