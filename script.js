document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const totalQuantityInput = document.getElementById('totalQuantity');
    const qualityPercentageInput = document.getElementById('qualityPercentage');
    const percentageValueDisplay = document.getElementById('percentageValue');
    const displayPercentageA = document.getElementById('displayPercentageA');

    // Result Elements - A Quality
    const totalAElement = document.getElementById('totalA');
    const countA90kElement = document.getElementById('countA90k');
    const totalA90kElement = document.getElementById('totalA90k');
    const countA1500Element = document.getElementById('countA1500');
    const totalA1500Element = document.getElementById('totalA1500');

    // Result Elements - B Quality
    const totalBElement = document.getElementById('totalB');
    const countB90kElement = document.getElementById('countB90k');
    const totalB90kElement = document.getElementById('totalB90k');
    const countB1500Element = document.getElementById('countB1500');
    const totalB1500Element = document.getElementById('totalB1500');
    const countB500Element = document.getElementById('countB500');
    const totalB500Element = document.getElementById('totalB500');
    const countB50Element = document.getElementById('countB50');
    const totalB50Element = document.getElementById('totalB50');
    const countB1Element = document.getElementById('countB1');
    const totalB1Element = document.getElementById('totalB1');

    // Formatting utility
    const formatNumber = (num) => new Intl.NumberFormat('tr-TR').format(num);

    // Format input with dots as user types
    function formatInput(e) {
        // Remove existing dots and non-digits
        let value = e.target.value.replace(/\D/g, '');

        if (value === '') {
            e.target.value = '';
            calculate();
            return;
        }

        // Format with dots
        const formatted = new Intl.NumberFormat('tr-TR').format(value);
        e.target.value = formatted;

        calculate();
    }

    function calculate() {
        // Parse the input string, removing dots to get raw number
        const rawValue = totalQuantityInput.value.replace(/\./g, '');
        const total = parseInt(rawValue) || 0;
        const percentage = parseInt(qualityPercentageInput.value) || 80;

        // Update percentage display
        percentageValueDisplay.textContent = `${percentage}%`;
        displayPercentageA.textContent = percentage;

        if (total === 0) {
            resetDisplays();
            return;
        }

        // --- Step 1: Calculate Target A ---
        // Target amount for A Quality based on percentage
        const targetA = Math.floor(total * (percentage / 100));

        // --- Step 2: Pack A Quality ---
        // Priority: 90,000 -> 1,500
        const packsA90k = Math.floor(targetA / 90000);
        let remainderA = targetA % 90000;

        const packsA1500 = Math.floor(remainderA / 1500);
        // The leftovers from A (remainderA % 1500) will logically "fall" into B 
        // because ActualA is only what fit into the packs.

        const actualA = (packsA90k * 90000) + (packsA1500 * 1500);

        // --- Step 3: Calculate B Quality ---
        // B is everything that wasn't packed into A
        const totalB = total - actualA;

        // --- Step 4: Pack B Quality ---
        // Priority: 90,000 -> 1,500 -> 500 -> 50 -> 1
        let currentB = totalB;

        const packsB90k = Math.floor(currentB / 90000);
        currentB %= 90000;

        const packsB1500 = Math.floor(currentB / 1500);
        currentB %= 1500;

        const packsB500 = Math.floor(currentB / 500);
        currentB %= 500;

        const packsB50 = Math.floor(currentB / 50);
        currentB %= 50;

        const packsB1 = Math.floor(currentB / 1); // Should match currentB exactly

        // --- Update UI ---

        // A Quality
        totalAElement.textContent = formatNumber(actualA);
        countA90kElement.textContent = formatNumber(packsA90k);
        totalA90kElement.textContent = `= ${formatNumber(packsA90k * 90000)}`;
        countA1500Element.textContent = formatNumber(packsA1500);
        totalA1500Element.textContent = `= ${formatNumber(packsA1500 * 1500)}`;

        // B Quality
        totalBElement.textContent = formatNumber(totalB);
        countB90kElement.textContent = formatNumber(packsB90k);
        totalB90kElement.textContent = `= ${formatNumber(packsB90k * 90000)}`;
        countB1500Element.textContent = formatNumber(packsB1500);
        totalB1500Element.textContent = `= ${formatNumber(packsB1500 * 1500)}`;
        countB500Element.textContent = formatNumber(packsB500);
        totalB500Element.textContent = `= ${formatNumber(packsB500 * 500)}`;
        countB50Element.textContent = formatNumber(packsB50);
        totalB50Element.textContent = `= ${formatNumber(packsB50 * 50)}`;
        countB1Element.textContent = formatNumber(packsB1);
        totalB1Element.textContent = `= ${formatNumber(packsB1 * 1)}`;
    }

    function resetDisplays() {
        [totalAElement, countA90kElement, totalA90kElement, countA1500Element, totalA1500Element,
            totalBElement, countB90kElement, totalB90kElement, countB1500Element, totalB1500Element,
            countB500Element, totalB500Element, countB50Element, totalB50Element, countB1Element, totalB1Element]
            .forEach(el => {
                if (el.id.startsWith('total') && el.id.length > 6 && !['totalA', 'totalB'].includes(el.id)) {
                    el.textContent = '= 0';
                } else {
                    el.textContent = '0';
                }
            });
    }

    // Event Listeners
    totalQuantityInput.addEventListener('input', formatInput);
    qualityPercentageInput.addEventListener('input', calculate);

    // Initial calculation (optional, usually 0)
    calculate();
});
