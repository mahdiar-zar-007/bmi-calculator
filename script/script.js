
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");

const bmiValue = document.querySelector(".bmi_value");
const bmiStatus = document.querySelector(".bmi_status");

const calculateBtn = document.querySelector(".calculate_btn");
const resetBtn = document.querySelector(".reset_btn");

calculateBtn.addEventListener("click", function () {

    const weight = Number(weightInput.value);
    const height = Number(heightInput.value);

    if (weight <= 0 || height <= 0 || !weightInput.value || !heightInput.value) {
        alert("Please enter valid values!");
        return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    bmiValue.textContent = bmi.toFixed(1);

    if (bmi < 18.5) {
        bmiStatus.textContent = "Underweight";
    } else if (bmi < 25) {
        bmiStatus.textContent = "Normal";
    } else if (bmi < 30) {
        bmiStatus.textContent = "Overweight";
    } else {
        bmiStatus.textContent = "Obese";
    }
});

resetBtn.addEventListener("click", function () {

    weightInput.value = "";
    heightInput.value = "";

    bmiValue.textContent = "0.0";
    bmiStatus.textContent = "N/A";
});
