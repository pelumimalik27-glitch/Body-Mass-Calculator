function submit(){ 
    const name = document.getElementById("unique").value;
    let weight = parseFloat(document.getElementById("mass").value);
    let height = parseFloat(document.getElementById("lenght").value);

    // arithmetic operation
    let heightSquared = height * height;
    let bmi = weight / heightSquared;

    bmi = bmi.toFixed(2);

    // comparison operation
    let isUnderWeight = (bmi < 18.5);
    let isNormalWeight = (bmi >= 18.5 && bmi < 25);
    let isOverWeight = (bmi >= 25);

    let isHighRisk = isOverWeight || (weight > 90);
    if (isHighRisk){
        window.alert("Please Reduce The Intake of Fat");
    }

    console.log("Name:", name);
    console.log("Body Mass Index:", bmi);
    console.log("Underweight:", isUnderWeight);
    console.log("Normal Weight:", isNormalWeight);
    console.log("Overweight:", isOverWeight);
    console.log("High Risk Alert:", isHighRisk);

    let message = `The Calculated BMI of ${name} with a Weight of ${weight} kg and a Height of ${height} m is ${bmi}`;
    document.getElementById("total").innerHTML = message;
}
