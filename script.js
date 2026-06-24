//Don't change or delete the try/catch block
const vaccinedata={
    "Measles, Mumps and Rubella":["TRESIVAC","Abhay-Vac 3"],
    "Covid":["Covishield","COVAXIN","Sputnik"],
    "Tuberculosis":["Bacillus Calmette-Guerin"],
    "Dengue":["Live Attenuated Vaccines","Chimeric Live Attenuated Vaccines","Inactivated Vaccines","Subunit Vaccines","Nucleic Acid-Based Vaccines"],
    "Others":["NASOVAC","Monovalent oral polio vaccine (mOPV) Type 1"]
}
function vaccineOnChange() { 
    try{
        
        // Get the value of diseases component by using DOM methods
        // Based on the value of diseases component, populate the vaccine dropdown 
        const diseaseSelect=document.getElementById("diseases");
        const  vaccineSelect=document.getElementById("vaccine");
        const selectedD=diseaseSelect.value;
    //    vaccineSelect.innerHTML='<option value="">-Select Vaccine-</option>'
        if(selectedD  && vaccinedata[selectedD]){
            const Vaccines=vaccinedata[selectedD];
            Vaccines.forEach( vaccine=>{
                const option=document.createElement("option");
                option.value=vaccine;
                option.text=vaccine;
                vaccineSelect.appendChild(option);
            })
        }
    }catch(err){
        document.getElementById("result").innerHTML="Function vaccineOnChange: "+err;
    }
}

function registerRequest() {
 try{
        
        // Get the values of required components using DOM methods
        // If no selection has been made from both (or) one of the dropdown lists, then display the corresponding message in div with id result
        // When there’s valid data in ALL fields, display the message in div tag as per the description
        const name=document.getElementById("name").value;
        const disease=document.getElementById("diseases").value;
        const vaccine=document.getElementById("vaccine").value;
        const message=document.getElementById("result");
        if(!name || !disease || !vaccine){
            message.innerHTML="Select values from all dropdown lists."
        }
        else {
            message.innerHTML=`Hi ${name}, your request for ${disease} - ${vaccine} vaccine has been placed successfully.`;
        }
    }catch(err){
        document.getElementById("result").innerHTML="Function registerRequest: "+err;
    }
}