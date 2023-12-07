function calc() {
    if (studentName.value =="" || english.value =="" || math.value =="" || studentId.value =="" || gov.value =="" || lit.value =="" || crs.value =="" || eco.value =="") {
        errorDiv.style.display = "block"
    }
    else 
    var check = confirm("Are you sure you want to continue?")
    if (english.value >100 || math.value >100 || gov.value >100 || lit.value >100 || crs.value >100 || eco.value >100) {
        errorDiv.style.display = "block"
        document.getElementById("errorDiv").innerHTML = "Invalid score, score can't be more than 100"
    }
    else if(check == true) {
        errorDiv.style.display = "none"
        var sum = Number(english.value) + Number(math.value) + Number(lit.value) + Number(gov.value) + Number(eco.value) + Number(crs.value)
        var cumu = (sum/600 * 100).toFixed(2) + "%"
        document.getElementById('greetings').innerHTML = "Hello " + studentName.value + ","
        document.getElementById('result').innerHTML = "your result is " + cumu
        
        document.getElementById('studentName').value = ""
        document.getElementById('english').value = ""
        document.getElementById('math').value = ""
        document.getElementById('studentId').value = ""
        document.getElementById('gov').value = ""
        document.getElementById('lit').value = ""
        document.getElementById('crs').value = ""
        document.getElementById('eco').value = ""
    }
    else {
        console.log("Check Again");
    }
}