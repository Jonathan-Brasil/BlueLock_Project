document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const gameModeSelect = document.getElementById('game-mode');
    const formationSelect = document.getElementById('formation');
    const resetBtn = document.getElementById('reset-btn');
    const soccerField = document.getElementById('soccer-field');
    const playerList = document.getElementById('player-list');
    const playerUpload = document.getElementById('player-upload');
    const playerModal = document.getElementById('player-modal');
    const closeModal = document.querySelector('.close');
    const playerOptions = document.getElementById('player-options');

    // Game state
    let players = [];
    let selectedPosition = null;
    let currentFormation = [];
    let currentMode = '5v5';

    // Formations configuration
    const formations = {
        '5v5': {
            '2-2': [
                { x: 20, y: 50 },
                { x: 40, y: 30 },
                { x: 40, y: 70 },
                { x: 70, y: 50 },
                { x: 90, y: 50 }
            ],
            '3-1': [
                { x: 20, y: 50 },
                { x: 40, y: 20 },
                { x: 40, y: 50 },
                { x: 40, y: 80 },
                { x: 90, y: 50 }
            ],
            '1-3': [
                { x: 20, y: 50 },
                { x: 60, y: 20 },
                { x: 60, y: 50 },
                { x: 60, y: 80 },
                { x: 90, y: 50 }
            ]
        },
        '8v8': {
            '3-3-1': [
                { x: 10, y: 50 },
                { x: 25, y: 25 },
                { x: 25, y: 50 },
                { x: 25, y: 75 },
                { x: 50, y: 25 },
                { x: 50, y: 50 },
                { x: 50, y: 75 },
                { x: 90, y: 50 }
            ],
            '3-2-2': [
                { x: 10, y: 50 },
                { x: 25, y: 25 },
                { x: 25, y: 50 },
                { x: 25, y: 75 },
                { x: 50, y: 35 },
                { x: 50, y: 65 },
                { x: 75, y: 35 },
                { x: 75, y: 65 }
            ],
            '2-4-1 (Diamante)': [
                { x: 10, y: 50 },
                { x: 25, y: 35 },
                { x: 25, y: 65 },
                { x: 40, y: 20 },
                { x: 40, y: 50 },
                { x: 40, y: 80 },
                { x: 60, y: 50 },
                { x: 90, y: 50 }
            ],
            '2-3-2': [
                { x: 10, y: 40 },
                { x: 10, y: 60 },
                { x: 30, y: 30 },
                { x: 30, y: 50 },
                { x: 30, y: 70 },
                { x: 70, y: 40 },
                { x: 70, y: 60 },
                { x: 90, y: 50 }
            ],
            '3-2-1-1': [
                { x: 10, y: 50 },
                { x: 25, y: 25 },
                { x: 25, y: 50 },
                { x: 25, y: 75 },
                { x: 50, y: 30 },
                { x: 50, y: 70 },
                { x: 75, y: 50 },
                { x: 90, y: 50 }
            ],
            '4-2-1': [
                { x: 10, y: 30 },
                { x: 10, y: 70 },
                { x: 20, y: 20 },
                { x: 20, y: 80 },
                { x: 50, y: 40 },
                { x: 50, y: 60 },
                { x: 80, y: 50 },
                { x: 90, y: 50 }
            ]
        }
    };

    // Blue Lock characters from local img folder
    const blueLockPlayers = [
        { id: 1, name: 'Charles', image: 'img/Charles.webp' },
        { id: 2, name: 'Julian Loki', image: 'img/Julian_Loki.webp' },
        { id: 3, name: 'Kenyu Yukimiya', image: 'img/Kenyu_Yukimiya.webp' },
        { id: 4, name: 'Lorenzo', image: 'img/Lorenzo_Teeth.webp' },
        { id: 5, name: 'Oliver Aiku', image: 'img/Oliver_Aiku.webp' },
        { id: 6, name: 'Rin Itoshi', image: 'img/Rin_Itoshi.webp' },
        { id: 7, name: 'Sae Itoshi', image: 'img/Sae_Itoshi.webp' },
        { id: 8, name: 'Seishiro Nagi', image: 'img/Seishiro_Nagi.webp' },
        { id: 9, name: 'Yoichi Isagi', image: 'img/Yoichi_Isagi.webp' },
        {id: 10, name: 'BOT', image: "img/BOT.webp"}
    ];

    // Initialize the app
    function init() {
        populateFormations();
        createField();
        setupEventListeners();
        loadSamplePlayers();
    }

    // Populate formation select based on game mode
    function populateFormations() {
        formationSelect.innerHTML = '';
        const modeFormations = formations[currentMode] || {};
        
        Object.keys(modeFormations).forEach(formation => {
            const option = document.createElement('option');
            option.value = formation;
            option.textContent = formation;
            formationSelect.appendChild(option);
        });
        
        applyFormation();
    }

    // Create the soccer field with markings
    function createField() {
        // Clear existing field
        soccerField.innerHTML = '';
        
        // Add center circle
        const centerCircle = document.createElement('div');
        centerCircle.className = 'center-circle';
        soccerField.appendChild(centerCircle);
        
        // Add center line
        const centerLine = document.createElement('div');
        centerLine.className = 'field-line center-line';
        centerLine.style.position = 'absolute';
        centerLine.style.top = '0';
        centerLine.style.left = '50%';
        centerLine.style.width = '2px';
        centerLine.style.height = '100%';
        centerLine.style.backgroundColor = 'white';
        soccerField.appendChild(centerLine);
    }

    // Apply the selected formation
    function applyFormation() {
        // Clear existing player markers
        const existingMarkers = document.querySelectorAll('.player-marker');
        existingMarkers.forEach(marker => marker.remove());
        
        const formationKey = formationSelect.value;
        currentFormation = formations[currentMode][formationKey] || [];
        
        // Create player markers
        currentFormation.forEach((pos, index) => {
            const marker = document.createElement('div');
            marker.className = 'player-marker';
            marker.dataset.position = index;
            marker.style.left = `${pos.x}%`;
            marker.style.top = `${pos.y}%`;
            
            // Add player number
            const number = document.createElement('div');
            number.className = 'player-number';
            number.textContent = index + 1;
            marker.appendChild(number);
            
            // Add click event to select player
            marker.addEventListener('click', (e) => {
                e.stopPropagation();
                selectPosition(marker);
            });
            
            // Make marker draggable
            makeDraggable(marker);
            
            soccerField.appendChild(marker);
        });
    }

    // Make player markers draggable
    function makeDraggable(element) {
        let startX, startY, initialX, initialY;
        let isDragging = false;
        
        element.addEventListener('mousedown', startDrag);
        
        function startDrag(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Get initial positions
            const rect = element.getBoundingClientRect();
            const fieldRect = soccerField.getBoundingClientRect();
            
            // Calculate the offset from the top-left of the element
            const offsetX = e.clientX - rect.left;
            const offsetY = e.clientY - rect.top;
            
            // Get current position in percentages
            const currentX = parseFloat(element.style.left) || 0;
            const currentY = parseFloat(element.style.top) || 0;
            
            // Store initial values
            startX = e.clientX;
            startY = e.clientY;
            initialX = currentX;
            initialY = currentY;
            
            // Set cursor and z-index
            document.body.style.cursor = 'grabbing';
            element.style.zIndex = '100';
            element.style.boxShadow = '0 0 15px rgba(0,0,0,0.2)';
            
            // Add event listeners
            document.addEventListener('mousemove', drag);
            document.addEventListener('mouseup', stopDrag);
        }
        
        function drag(e) {
            if (!startX || !startY) return;
            
            e.preventDefault();
            e.stopPropagation();
            
            const fieldRect = soccerField.getBoundingClientRect();
            
            // Calculate new position in percentages
            const deltaX = ((e.clientX - startX) / fieldRect.width) * 100;
            const deltaY = ((e.clientY - startY) / fieldRect.height) * 100;
            
            let newX = initialX + deltaX;
            let newY = initialY + deltaY;
            
            // Keep within field boundaries
            newX = Math.max(0, Math.min(100 - (element.offsetWidth / fieldRect.width * 100), newX));
            newY = Math.max(0, Math.min(100 - (element.offsetHeight / fieldRect.height * 100), newY));
            
            // Apply new position
            element.style.left = `${newX}%`;
            element.style.top = `${newY}%`;
            
            // Update the formation position
            const positionIndex = parseInt(element.dataset.position);
            if (!isNaN(positionIndex) && currentFormation[positionIndex]) {
                currentFormation[positionIndex] = { x: newX, y: newY };
            }
            
            isDragging = true;
        }
        
        function stopDrag() {
            if (isDragging) {
                // Update the final position
                const positionIndex = parseInt(element.dataset.position);
                if (!isNaN(positionIndex) && currentFormation[positionIndex]) {
                    const rect = element.getBoundingClientRect();
                    const fieldRect = soccerField.getBoundingClientRect();
                    const x = ((rect.left + rect.width/2 - fieldRect.left) / fieldRect.width) * 100;
                    const y = ((rect.top + rect.height/2 - fieldRect.top) / fieldRect.height) * 100;
                    
                    element.style.left = `${x}%`;
                    element.style.top = `${y}%`;
                    currentFormation[positionIndex] = { x, y };
                }
            }
            
            // Clean up
            document.body.style.cursor = '';
            element.style.zIndex = '10';
            element.style.boxShadow = '';
            
            // Remove event listeners
            document.removeEventListener('mousemove', drag);
            document.removeEventListener('mouseup', stopDrag);
            
            // Reset values
            startX = startY = initialX = initialY = null;
            isDragging = false;
        }
    }

    // Select a position to assign a player
    function selectPosition(marker) {
        // Remove previous selection
        document.querySelectorAll('.player-marker').forEach(m => {
            m.classList.remove('selected');
        });
        
        // Select new position
        marker.classList.add('selected');
        selectedPosition = marker;
        
        // Show player selection modal
        showPlayerModal();
    }

    // Show player selection modal
    function showPlayerModal() {
        playerModal.style.display = 'flex';
        populatePlayerOptions();
    }

    // Hide player selection modal
    function hidePlayerModal() {
        playerModal.style.display = 'none';
    }

    // Populate player options in the modal
    function populatePlayerOptions() {
        playerOptions.innerHTML = '';
        
        // Add uploaded players
        players.forEach(player => {
            const option = createPlayerOption(player);
            playerOptions.appendChild(option);
        });
        
        // Add sample Blue Lock players
        blueLockPlayers.forEach(player => {
            const option = createPlayerOption(player);
            playerOptions.appendChild(option);
        });
    }

    // Create a player option element
    function createPlayerOption(player) {
        const option = document.createElement('div');
        option.className = 'player-option';
        option.dataset.playerId = player.id;
        
        const img = document.createElement('img');
        img.src = player.image;
        img.alt = player.name;
        
        const name = document.createElement('span');
        name.textContent = player.name;
        
        option.appendChild(img);
        option.appendChild(name);
        
        option.addEventListener('click', () => assignPlayerToPosition(player));
        
        return option;
    }

    // Assign a player to the selected position
    function assignPlayerToPosition(player) {
        if (!selectedPosition) return;
        
        // Clear previous player content
        selectedPosition.innerHTML = '';
        
        // Create player image
        const img = document.createElement('img');
        img.src = player.image;
        img.alt = player.name;
        img.title = player.name;
        
        // Add player number (initially hidden when there's an image)
        const number = document.createElement('div');
        number.className = 'player-number';
        number.textContent = parseInt(selectedPosition.dataset.position) + 1;
        number.style.display = 'none'; // Hide the number when there's an image
        
        selectedPosition.appendChild(img);
        selectedPosition.appendChild(number);
        selectedPosition.dataset.playerId = player.id;
        
        // Close the modal
        hidePlayerModal();
    }

    // Handle file upload
    function handleFileUpload(e) {
        const files = Array.from(e.target.files);
        
        files.forEach((file, index) => {
            const reader = new FileReader();
            
            reader.onload = (event) => {
                const player = {
                    id: `uploaded-${Date.now()}-${index}`,
                    name: file.name.replace(/\.[^/.]+$/, ''), // Remove file extension
                    image: event.target.result
                };
                
                players.push(player);
                
                // Add to player list
                const playerElement = document.createElement('div');
                playerElement.className = 'player-avatar';
                playerElement.dataset.playerId = player.id;
                playerElement.title = player.name;
                
                const img = document.createElement('img');
                img.src = player.image;
                img.alt = player.name;
                
                playerElement.appendChild(img);
                playerList.appendChild(playerElement);
                
                // Make player draggable to field
                playerElement.draggable = true;
                playerElement.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('playerId', player.id);
                });
            };
            
            reader.readAsDataURL(file);
        });
    }

    // Load sample Blue Lock players
    function loadSamplePlayers() {
        blueLockPlayers.forEach(player => {
            const playerElement = document.createElement('div');
            playerElement.className = 'player-avatar';
            playerElement.dataset.playerId = player.id;
            playerElement.title = player.name;
            
            const img = document.createElement('img');
            img.src = player.image;
            img.alt = player.name;
            
            playerElement.appendChild(img);
            playerList.appendChild(playerElement);
            
            // Make player draggable to field
            playerElement.draggable = true;
            playerElement.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('playerId', player.id);
            });
        });
    }

    // Setup event listeners
    function setupEventListeners() {
        // Game mode change
        gameModeSelect.addEventListener('change', (e) => {
            currentMode = e.target.value;
            populateFormations();
        });
        
        // Formation change
        formationSelect.addEventListener('change', applyFormation);
        
        // Reset button
        resetBtn.addEventListener('click', resetFormation);
        
        // Player upload
        playerUpload.addEventListener('change', handleFileUpload);
        
        // Close modal
        closeModal.addEventListener('click', hidePlayerModal);
        
        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === playerModal) {
                hidePlayerModal();
            }
        });
        
        // Handle drag over for player drop
        soccerField.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        // Handle player drop on field
        soccerField.addEventListener('drop', (e) => {
            e.preventDefault();
            const playerId = e.dataTransfer.getData('playerId');
            
            // Find the closest position marker
            const markers = document.querySelectorAll('.player-marker');
            let closestMarker = null;
            let minDistance = Infinity;
            
            const rect = soccerField.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            markers.forEach(marker => {
                const markerRect = marker.getBoundingClientRect();
                const markerX = markerRect.left + markerRect.width / 2 - rect.left;
                const markerY = markerRect.top + markerRect.height / 2 - rect.top;
                
                const distance = Math.sqrt(
                    Math.pow(x - markerX, 2) + 
                    Math.pow(y - markerY, 2)
                );
                
                if (distance < minDistance) {
                    minDistance = distance;
                    closestMarker = marker;
                }
            });
            
            if (closestMarker && minDistance < 100) { // Max distance to snap
                selectedPosition = closestMarker;
                const player = [...blueLockPlayers, ...players].find(p => p.id === playerId);
                if (player) {
                    assignPlayerToPosition(player);
                }
            }
        });
    }

    // Reset the formation
    function resetFormation() {
        // Clear player assignments
        document.querySelectorAll('.player-marker').forEach(marker => {
            marker.innerHTML = '';
            const number = document.createElement('div');
            number.className = 'player-number';
            number.textContent = parseInt(marker.dataset.position) + 1;
            marker.appendChild(number);
            delete marker.dataset.playerId;
        });
        
        // Reset formation positions
        applyFormation();
    }

    // Initialize the app
    init();
});
