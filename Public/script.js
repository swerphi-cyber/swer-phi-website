function submitComment() {
    const commentBox = document.getElementById('userComment');
    const display = document.getElementById('commentDisplay');
    
    if (commentBox.value.trim() === "") {
        alert("Please enter a comment.");
        return;
    }

    const newComment = document.createElement('p');
    newComment.style.background = "#eee";
    newComment.style.padding = "10px";
    newComment.innerHTML = `<strong>Citizen:</strong> ${commentBox.value}`;
    
    display.appendChild(newComment);
    commentBox.value = ""; // Clear the box
}
function filterNews() {
    // 1. Get the search text and filter values
    const searchInput = document.getElementById('newsSearch').value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter').value;
    
    // 2. Grab all news cards
    const cards = document.querySelectorAll('.news-card');

    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        const description = card.querySelector('p').innerText.toLowerCase();
        
        // We look for the "tag" class we created in the previous step
        const isVideo = card.querySelector('.video-tag') !== null;
        const isDoc = card.querySelector('.doc-tag') !== null;
        const isAudio = card.querySelector('.audio-tag') !== null;
        const isGraphic = card.querySelector('.graphic-tag') !== null;

        // 3. Logic: Does it match search AND filter?
        let matchesSearch = title.includes(searchInput) || description.includes(searchInput);
        let matchesType = false;

        if (typeFilter === 'all') matchesType = true;
        else if (typeFilter === 'video' && isVideo) matchesType = true;
        else if (typeFilter === 'doc' && isDoc) matchesType = true;
        else if (typeFilter === 'audio' && isAudio) matchesType = true;
        else if (typeFilter === 'graphic' && isGraphic) matchesType = true;

        // 4. Show or Hide the card
        if (matchesSearch && matchesType) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}
function animateNumbers() {
    const stats = [
        { id: 'stat-vaccination', target: 85, suffix: '%' },
        { id: 'stat-hospitals', target: 124, suffix: '' },
        { id: 'stat-research', target: 12, suffix: '' },
        { id: 'stat-alerts', target: 0, suffix: '' }
    ];

    stats.forEach(stat => {
        const element = document.getElementById(stat.id);
        let count = 0;
        const speed = 2000 / stat.target; // All finish in 2 seconds

        const updateCount = () => {
            if (count < stat.target) {
                count++;
                element.innerText = count + stat.suffix;
                setTimeout(updateCount, speed);
            } else {
                element.innerText = stat.target + stat.suffix;
            }
        };
        updateCount();
    });
}

// Ensure this runs when the Home Page loads
if (document.getElementById('stat-vaccination')) {
    window.addEventListener('DOMContentLoaded', animateNumbers);
}