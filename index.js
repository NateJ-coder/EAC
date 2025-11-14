// Sample data representing the meter readings for Scheme 1 (10 units)
const unitData = [
    { unit: 1, lastReading: 567436.90 },
    { unit: 2, lastReading: 675392.90 },
    { unit: 3, lastReading: 3456.89 },
    { unit: 4, lastReading: 6749.09 },
    { unit: 5, lastReading: 2674985.98 },
    { unit: 6, lastReading: 37864.90 },
    { unit: 7, lastReading: 36754.73 },
    { unit: 8, lastReading: 386.90 },
    { unit: 9, lastReading: 8743.34 },
    { unit: 10, lastReading: 6754.00 }
];

// --- VIEW NAVIGATION ---
function showSection(sectionId) {
    document.getElementById('dashboard-menu').classList.add('hidden');
    document.getElementById('project-content').classList.add('hidden');
    document.getElementById('visitor-management-content').classList.add('hidden');
    document.getElementById('people-movement-content').classList.add('hidden');
    document.getElementById(sectionId).classList.remove('hidden');
}

function loadUtilityInput() {
    showSection('project-content');
    generateReadingInputs();
}

function loadVisitorManagement() {
    showSection('visitor-management-content');
}

function loadPeopleMovement() {
    showSection('people-movement-content');
}

function goToDashboard() {
    document.getElementById('project-content').classList.add('hidden');
    document.getElementById('visitor-management-content').classList.add('hidden');
    document.getElementById('people-movement-content').classList.add('hidden');
    document.getElementById('dashboard-menu').classList.remove('hidden');

    const licenceOutput = document.getElementById('license-disk-output');
    if (licenceOutput) licenceOutput.classList.add('hidden');

    const domesticAlert = document.getElementById('domestic-alert-output');
    if (domesticAlert) domesticAlert.classList.add('hidden');

    isLicenseScanned = false;
    isDriversScanned = false;
}

document.addEventListener('DOMContentLoaded', () => {
    goToDashboard();
});

// --- PROJECT 1: UTILITY INPUT LOGIC ---
function generateReadingInputs() {
    const list = document.getElementById('meter-readings-list');
    list.innerHTML = '';
    unitData.forEach(data => {
        const row = document.createElement('div');
        row.className = 'unit-reading-row';
        const inputId = `unit-${data.unit}-reading`;
        row.innerHTML = `
            <label for="${inputId}">Unit ${data.unit}</label>
            <input type="number" step="0.01" id="${inputId}"
                   data-last-reading="${data.lastReading}"
                   placeholder="${data.lastReading.toLocaleString()} (Last Read)" />
        `;
        list.appendChild(row);
    });
}

function processReadings() {
    const reportData = [];
    let alertCount = 0;

    unitData.forEach(data => {
        const input = document.getElementById(`unit-${data.unit}-reading`);
        const currentReading = parseFloat(input.value);
        const lastReading = parseFloat(input.dataset.lastReading);
        const consumed = currentReading - lastReading;

        if (isNaN(currentReading)) {
            // Ignore empty readings in the demo
            return;
        }

        let alertStatus = '';
        if (consumed <= 0) {
            alertStatus = '⚠️ ALERT/check reading again';
            input.style.border = '2px solid red';
            alertCount++;
        } else {
            input.style.border = '1px solid #d1d5db';
        }

        reportData.push({
            Unit: `Unit ${data.unit}`,
            "Today's Reading Date": new Date().toLocaleDateString('en-ZA'),
            Reading: currentReading.toFixed(2),
            Consumed: consumed.toFixed(2),
            Alert: alertStatus
        });
    });

    if (alertCount > 0) {
        alert(`❌ ${alertCount} unit(s) show negative or zero consumption. Please recheck those values.`);
        return;
    }

    // Simulate Excel/PDF + Email
    console.log('--- Simulated MS Excel Report (Real-time) ---');
    console.table(reportData);
    alert('✅ Readings accepted. A report would now be generated and emailed from the backend.');

    // Redirect to "this is where the report generation would happen"
    window.location.href = 'utility-report-placeholder.html';
}

// --- PROJECT 2: VISITOR MANAGEMENT LOGIC ---
let isLicenseScanned = false;
let isDriversScanned = false;
let visitorLog = [];

function simulateScan(type) {
    const outputElement = (type === 'license')
        ? document.getElementById('license-disk-output')
        : document.querySelector('#visitor-management-content .form-group:nth-child(4) .scan-output');

    if (type === 'license') {
        const reg = 'WTS659W';
        const make = 'NISSAN';
        document.getElementById('car-reg').textContent = reg;
        document.getElementById('car-make').textContent = make;
        isLicenseScanned = true;
        alert(`✅ Licence Disk Scan Complete! Vehicle: ${make} (${reg})`);
    } else if (type === 'drivers') {
        isDriversScanned = true;
        alert("✅ Driver's Licence Scan Complete! Data is ready for the report.");
    }

    if (outputElement) {
        outputElement.classList.remove('hidden');
    }
}

function logVisitorEntry() {
    const unit = document.getElementById('visit-unit').value;
    const name = document.getElementById('visitor-name').value;
    const reg = document.getElementById('car-reg').textContent;

    if (!unit || !name) {
        alert("❌ Please enter a Unit Number and Visitor Name.");
        return;
    }
    if (!isLicenseScanned || !isDriversScanned) {
        alert("❌ Both Licence Disk and Driver's Licence must be scanned before logging the entry.");
        return;
    }

    const logTime = new Date().toLocaleString();
    visitorLog.push({
        Time: logTime,
        Unit: unit,
        Visitor: name,
        VehicleReg: reg
    });

    console.log('--- Simulated Visitor Entry Log ---');
    console.log(`Time: ${logTime}`);
    console.log(`Unit: ${unit}`);
    console.log(`Visitor: ${name}`);
    console.log(`Vehicle Reg: ${reg}`);
    console.log('--- End of Log ---');

    alert(`✅ Visitor Logged! ${name} is now cleared to visit ${unit}. A PDF/Excel report + alert would be triggered.`);

    // Redirect to visitor reporting / alert explanation
    window.location.href = 'visitor-report-placeholder.html';
}

// Export visitor log as CSV (front-end only)
function exportVisitorLog() {
    if (visitorLog.length === 0) {
        alert('No visitor entries to export yet.');
        return;
    }

    const csvRows = [Object.keys(visitorLog[0]).join(',')];
    visitorLog.forEach(entry => {
        csvRows.push(
            Object.values(entry)
                .map(v => '"' + String(v).replace(/"/g, '""') + '"')
                .join(',')
        );
    });

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'visitor_log_demo.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Reset visitor log and form
function resetVisitorDemo() {
    if (confirm('Reset all visitor log entries and clear the form?')) {
        visitorLog = [];
        document.getElementById('visitor-form').reset();
        const licenceOutput = document.getElementById('license-disk-output');
        if (licenceOutput) licenceOutput.classList.add('hidden');
        isLicenseScanned = false;
        isDriversScanned = false;
        alert('Visitor demo reset.');
    }
}

// Simulated alert modal for unauthorized entry (optional use)
function showAlertModal(message) {
    document.getElementById('alert-modal-message').textContent = message;
    document.getElementById('alert-modal').classList.remove('hidden');
}

function closeAlertModal() {
    document.getElementById('alert-modal').classList.add('hidden');
}

// --- PROJECT 3: PEOPLE MOVEMENT LOGIC ---
function clockIn(userType) {
    const timestamp = new Date().toLocaleString();

    if (userType === 'domestic') {
        const unit = 'Unit 5'; // placeholder; in production this is per worker/unit mapping
        const output = document.getElementById('domestic-alert-output');
        if (output) {
            output.textContent = `Simulated Alert: Domestic worker for ${unit} recorded at ${timestamp}. SMS/WhatsApp sent to Unit Owner.`;
            output.classList.remove('hidden');
        }
        console.log(`TIME & ATTENDANCE LOG: Domestic Worker for ${unit} - ${timestamp}`);
        alert(`✅ Biometric Clock-in successful! T&A recorded. Owner of ${unit} notified (simulated).`);

        // Redirect to biometric/alerts explanation
        window.location.href = 'biometric-alerts-placeholder.html';

    } else if (userType === 'security') {
        alert(`✅ Security Personnel Clock-in successful! Time/Date stamp recorded at ${timestamp}. (Simulated)`);
        console.log(`TIME & ATTENDANCE LOG: Security Guard - ${timestamp}`);
    }
}