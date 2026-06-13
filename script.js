// ===== ATTACK CARD GENERATE BUTTONS =====
const attackCards = document.querySelectorAll('.attack-card');
const logsGenerated = document.getElementById('logsGenerated');
const successIngestions = document.getElementById('successIngestions');
const lastIngestion = document.getElementById('lastIngestion');

// Attack type config for badges
const attackConfig = {
    'Brute Force Attack': { badge: 'badge-red', unit: 'attempts', color: 'var(--accent-red)' },
    'Password Spray': { badge: 'badge-orange', unit: 'users', color: 'var(--accent-orange)' },
    'Impossible Travel': { badge: 'badge-blue', unit: 'locations', color: 'var(--accent-blue)' },
    'Failure Spike': { badge: 'badge-purple', unit: 'attempts', color: 'var(--accent-purple)' }
};

// Add click event to each attack card's Generate button
attackCards.forEach(card => {
    const btn = card.querySelector('.generate-card-btn');

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        generateAttack(card, btn);
    });

    // Also allow clicking the card itself
    card.addEventListener('click', (e) => {
        if (e.target === btn) return; // avoid double trigger
        generateAttack(card, btn);
    });
});

function generateAttack(card, btn) {
    // Prevent multiple clicks
    if (btn.disabled) return;

    const attackName = card.getAttribute('data-attack');
    const attempts = parseInt(card.getAttribute('data-attempts')) || 0;

    // Highlight the selected card
    attackCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    // Button loading state
    btn.disabled = true;
    const originalText = btn.innerHTML;
    btn.innerHTML = '&#x23F3; Generating...';

    setTimeout(() => {
        // Update log statistics
        const currentLogs = parseInt(logsGenerated.textContent);
        const newLogs = currentLogs + attempts;
        logsGenerated.textContent = newLogs;
        successIngestions.textContent = newLogs;
        lastIngestion.textContent = 'Just now';

        // Add to recent attacks
        addRecentAttack(attackName, attempts);

        // Reset button
        btn.disabled = false;
        btn.innerHTML = originalText;

        // Remove selected state after a moment
        setTimeout(() => {
            card.classList.remove('selected');
        }, 500);

        // Show success notification
        showNotification('\u2705 ' + attackName + ' generated successfully with ' + attempts + ' attempts!');
    }, 1500);
}

// ===== ADD RECENT ATTACK =====
function addRecentAttack(name, count) {
    const container = document.getElementById('recentAttacksPanel');
    if (!container) return;

    const config = attackConfig[name] || { badge: 'badge-red', unit: 'attempts', color: 'var(--accent-red)' };

    const newItem = document.createElement('div');
    newItem.classList.add('recent-attack-item');
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(-10px)';
    newItem.innerHTML =
        '<div class="recent-attack-top">' +
            '<span class="recent-attack-name" style="color: ' + config.color + '">' + name + '</span>' +
            '<span class="recent-attack-badge ' + config.badge + '">' + count + ' ' + config.unit + '</span>' +
        '</div>' +
        '<div class="recent-attack-bottom">' +
            '<span class="recent-attack-time">Just now</span>' +
            '<span class="recent-attack-status">Success</span>' +
        '</div>';

    // Insert after the section header (before first recent-attack-item)
    const firstItem = container.querySelector('.recent-attack-item');
    if (firstItem) {
        container.insertBefore(newItem, firstItem);
    } else {
        container.appendChild(newItem);
    }

    // Animate in
    requestAnimationFrame(() => {
        newItem.style.transition = 'all 0.3s ease';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    });
}

// ===== NOTIFICATION =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText =
        'position: fixed;' +
        'bottom: 24px;' +
        'right: 24px;' +
        'background: #1c2333;' +
        'color: #e6edf3;' +
        'padding: 14px 24px;' +
        'border-radius: 10px;' +
        'border: 1px solid #3fb950;' +
        'font-size: 14px;' +
        'z-index: 1000;' +
        'box-shadow: 0 8px 32px rgba(0,0,0,0.3);' +
        'animation: slideIn 0.3s ease;';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}