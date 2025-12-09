const experienceLevel = document.getElementById('experiencelevel');
const salaryField = document.getElementById('salary');

function updateSalary() {
    let val = experienceLevel.value;
    if (val === "1-2")
        salaryField.value =
            "Salary: 25% / 60 CPM max\nMileage Daily: 800+ approved\nMileage Weekly: 4000 (Mon-Fri)\nWorking weeks: Min 3 weeks\nHome Days: 1Week = 1Day";
    else if (val === "2+")
        salaryField.value =
            "Salary: 27% / 65 CPM max\nMileage Daily: 800+ approved\nMileage Weekly: 4000 (Mon-Fri)\nWorking weeks: Min 3 weeks\nHome Days: 1Week = 1Day";
    else if (val === "hazmat")
        salaryField.value =
            "Hazmat Only: 70 CPM / 30%";
}

experienceLevel.addEventListener('change', updateSalary);
updateSalary();

document.getElementById('applicationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let form = document.getElementById('applicationForm');
    let body = '';
    for (let i = 0; i < form.elements.length; i++) {
        let el = form.elements[i];
        if (el.name && el.type !== 'submit' && el.type !== 'file') {
            body += `${el.name}: ${el.value}\n`;
        }
    }
    window.location.href =
        `mailto:shxriyor.z@icloud.com?subject=EagleWay Trucking Application&body=${encodeURIComponent(body)}`;
    alert("Email client will open. Attach files manually.");
});
