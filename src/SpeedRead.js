// Global variables
let words = [];
let currentWordIndex = 0;
let isPlaying = false;
let isRecording = false;
let wpm = 300;
let fontSize = 48;
let backgroundColor = '#1a1a2e';
let textColor = '#ffffff';
let animationTimeout = null;
let mediaRecorder = null;
let recordedChunks = [];
let audioContext = null;
let currentAudio = null;

// DOM elements
const fileInput = document.getElementById('fileInput');
const textInput = document.getElementById('textInput');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const wpmSlider = document.getElementById('wpmSlider');
const wpmValue = document.getElementById('wpmValue');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeValue = document.getElementById('fontSizeValue');
const bgColorPicker = document.getElementById('bgColorPicker');
const textColorPicker = document.getElementById('textColorPicker');
const musicSelect = document.getElementById('musicSelect');
const musicInfo = document.getElementById('musicInfo');
const stats = document.getElementById('stats');
const progressText = document.getElementById('progressText');
const previewBtn = document.getElementById('previewBtn');
const pauseBtn = document.getElementById('pauseBtn');
const recordBtn = document.getElementById('recordBtn');
const stopRecordBtn = document.getElementById('stopRecordBtn');
const downloadBtn = document.getElementById('downloadBtn');

// Initialize PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// Music library organized by mood/energy level
function getMusicUrl(preference, wpm) {
    const musicLibrary = {
        calm: [
            'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3',
            'https://cdn.pixabay.com/audio/2022/03/10/audio_c2eb8a6daf.mp3',
            'https://cdn.pixabay.com/audio/2023/10/30/audio_13ca1d9cb6.mp3'
        ],
        upbeat: [
            'https://cdn.pixabay.com/audio/2022/08/23/audio_c6b37077f7.mp3',
            'https://cdn.pixabay.com/audio/2022/03/24/audio_1d0201ad06.mp3',
            'https://cdn.pixabay.com/audio/2022/05/13/audio_3d09a7a57e.mp3'
        ],
        focus: [
            'https://cdn.pixabay.com/audio/2022/11/22/audio_fa98c82ac0.mp3',
            'https://cdn.pixabay.com/audio/2023/02/21/audio_1b37c1e0da.mp3',
            'https://cdn.pixabay.com/audio/2022/08/02/audio_69a61cd6d6.mp3'
        ]
    };
    
    // Auto-select based on WPM
    if (preference === 'auto') {
        if (wpm < 250) {
            preference = 'calm';
        } else if (wpm < 500) {
            preference = 'focus';
        } else {
            preference = 'upbeat';
        }
    }
    
    // Return null if no music
    if (preference === 'none' || !musicLibrary[preference]) {
        return null;
    }
    
    // Select random track from category
    const tracks = musicLibrary[preference];
    const randomIndex = Math.floor(Math.random() * tracks.length);
    
    return tracks[randomIndex];
}

// Update music info text
function updateMusicInfo() {
    if (musicSelect.value === 'auto') {
        let recommendation = '';
        if (wpm < 250) {
            recommendation = '🎵 Calm & Relaxing music will be selected';
        } else if (wpm < 500) {
            recommendation = '🎵 Focus & Concentration music will be selected';
        } else {
            recommendation = '🎵 Upbeat & Energetic music will be selected';
        }
        musicInfo.textContent = recommendation;
    } else if (musicSelect.value === 'none') {
        musicInfo.textContent = '🔇 No background music will be added';
    } else {
        musicInfo.textContent = `🎵 ${musicSelect.options[musicSelect.selectedIndex].text} music will be used`;
    }
}

// File upload handler
fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type === 'application/pdf') {
        await loadPDF(file);
    } else if (file.type === 'text/plain') {
        const text = await file.text();
        textInput.value = text;
        processText(text);
    } else {
        alert('Please upload a PDF or text file.');
    }
});

// Load PDF and extract text
async function loadPDF(file) {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + ' ';
        }

        textInput.value = fullText.trim();
        processText(fullText.trim());
    } catch (error) {
        console.error('Error loading PDF:', error);
        alert('Error loading PDF. Please try a different file.');
    }
}

// Text input handler
textInput.addEventListener('input', (e) => {
    processText(e.target.value);
});

// Process text into words
function processText(text) {
    words = text.split(/\s+/).filter(word => word.length > 0);
    currentWordIndex = 0;
    updateStats();
    updateProgressText();
    
    if (words.length > 0) {
        previewBtn.disabled = false;
        recordBtn.disabled = false;
        drawWordOnCanvas(words[0]);
    } else {
        previewBtn.disabled = true;
        recordBtn.disabled = true;
        clearCanvas();
    }
}

// Update statistics
function updateStats() {
    const estimatedTime = Math.round(words.length / wpm * 60);
    stats.textContent = `Words: ${words.length} | Est. time: ${estimatedTime}s at ${wpm} WPM`;
}

// Update progress text
function updateProgressText() {
    progressText.textContent = `Word ${currentWordIndex + 1} of ${words.length}`;
}

// WPM slider
wpmSlider.addEventListener('input', (e) => {
    wpm = parseInt(e.target.value);
    wpmValue.textContent = wpm;
    updateStats();
    updateMusicInfo();
});

// Font size slider
fontSizeSlider.addEventListener('input', (e) => {
    fontSize = parseInt(e.target.value);
    fontSizeValue.textContent = `${fontSize}px`;
    if (words.length > 0 && !isPlaying) {
        drawWordOnCanvas(words[currentWordIndex]);
    }
});

// Color pickers
bgColorPicker.addEventListener('input', (e) => {
    backgroundColor = e.target.value;
    if (words.length > 0 && !isPlaying) {
        drawWordOnCanvas(words[currentWordIndex]);
    }
});

textColorPicker.addEventListener('input', (e) => {
    textColor = e.target.value;
    if (words.length > 0 && !isPlaying) {
        drawWordOnCanvas(words[currentWordIndex]);
    }
});

// Music select handler
musicSelect.addEventListener('change', updateMusicInfo);

// Draw word on canvas
function drawWordOnCanvas(word) {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = textColor;
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(word, canvas.width / 2, canvas.height / 2);
}

// Clear canvas
function clearCanvas() {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Start playback
function startPlayback() {
    if (words.length === 0) return;
    
    isPlaying = true;
    previewBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';
    recordBtn.disabled = true;

    const interval = 60000 / wpm;
    
    function animate() {
        if (currentWordIndex >= words.length) {
            stopPlayback();
            return;
        }
        
        drawWordOnCanvas(words[currentWordIndex]);
        updateProgressText();
        currentWordIndex++;
        
        animationTimeout = setTimeout(animate, interval);
    }
    
    animate();
}

// Stop playback
function stopPlayback() {
    isPlaying = false;
    if (animationTimeout) {
        clearTimeout(animationTimeout);
        animationTimeout = null;
    }
    previewBtn.style.display = 'flex';
    pauseBtn.style.display = 'none';
    recordBtn.disabled = false;
    currentWordIndex = 0;
    updateProgressText();
    if (words.length > 0) {
        drawWordOnCanvas(words[0]);
    }
}

// Preview button
previewBtn.addEventListener('click', startPlayback);

// Pause button
pauseBtn.addEventListener('click', stopPlayback);

// Start recording with music
async function startRecording() {
    recordedChunks = [];
    currentWordIndex = 0;
    
    const stream = canvas.captureStream(30);
    
    // Get selected music preference
    const musicPreference = musicSelect.value;
    
    // Get music URL based on speed and preference
    const musicUrl = getMusicUrl(musicPreference, wpm);
    
    if (musicUrl) {
        try {
            // Create audio element
            currentAudio = new Audio();
            currentAudio.src = musicUrl;
            currentAudio.crossOrigin = "anonymous";
            currentAudio.volume = 0.3;
            currentAudio.loop = true;
            
            // Create audio context
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const source = audioContext.createMediaElementSource(currentAudio);
            const gainNode = audioContext.createGain();
            const destination = audioContext.createMediaStreamDestination();
            
            source.connect(gainNode);
            gainNode.connect(destination);
            gainNode.connect(audioContext.destination);
            gainNode.gain.value = 0.3;
            
            // Play audio
            await currentAudio.play();
            
            // Combine video and audio
            const audioTrack = destination.stream.getAudioTracks()[0];
            stream.addTrack(audioTrack);
            
        } catch (error) {
            console.error('Error loading music:', error);
            alert('Could not load background music. Recording without audio.');
        }
    }
    
    // Setup media recorder
    const options = {
        mimeType: 'video/webm;codecs=vp9',
        videoBitsPerSecond: 2500000
    };
    
    mediaRecorder = new MediaRecorder(stream, options);
    
    mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
            recordedChunks.push(e.data);
        }
    };
    
    mediaRecorder.onstop = () => {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            currentAudio = null;
        }
        if (audioContext) {
            audioContext.close();
            audioContext = null;
        }
        downloadBtn.style.display = 'flex';
    };
    
    mediaRecorder.start();
    isRecording = true;
    
    recordBtn.style.display = 'none';
    stopRecordBtn.style.display = 'flex';
    previewBtn.disabled = true;
    
    startPlayback();
}

// Stop recording
function stopRecording() {
    if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        isRecording = false;
        stopPlayback();
        
        stopRecordBtn.style.display = 'none';
        recordBtn.style.display = 'flex';
        previewBtn.disabled = false;
    }
}

// Download video
function downloadVideo() {
    if (recordedChunks.length === 0) return;
    
    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'speed-reading-video.webm';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Button event listeners
recordBtn.addEventListener('click', startRecording);
stopRecordBtn.addEventListener('click', stopRecording);
downloadBtn.addEventListener('click', downloadVideo);

// Initialize
clearCanvas();
updateMusicInfo();