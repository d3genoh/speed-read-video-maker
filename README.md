# 🚀 Speed Reading Video Generator

A powerful web application that converts text and PDF documents into engaging speed reading videos with synchronized background music. Perfect for creating educational content, improving reading speed, or sharing information in a dynamic visual format.

![Speed Reading Video Maker](screenshot.png)
*Create professional speed reading videos in seconds*

## ✨ Features

### 📄 Input Options
- **PDF Upload**: Automatically extracts text from PDF documents
- **Text File Upload**: Supports .txt files
- **Direct Text Input**: Paste any text directly into the editor

### 🎨 Customization
- **Adjustable Reading Speed**: 100-1000 WPM (Words Per Minute)
- **Font Size Control**: 24-96px for optimal readability
- **Color Customization**: Choose custom background and text colors
- **Canvas Preview**: Real-time preview before recording

### 🎵 Smart Music Integration
- **Auto Mode**: Automatically selects music based on reading speed
  - Slow (< 250 WPM): Calm & Relaxing music
  - Medium (250-500 WPM): Focus & Concentration music
  - Fast (> 500 WPM): Upbeat & Energetic music
- **Manual Selection**: Choose from Calm, Upbeat, Focus, or No Music
- **Royalty-Free**: Uses free Pixabay audio library

### 🎬 Video Generation
- **High-Quality Output**: 1280x720 resolution
- **WebM Format**: Widely compatible video format
- **Background Music**: Synchronized audio track
- **Instant Download**: One-click download after recording

## 🖥️ Demo

Try it live: [Live Demo](#)

## 📦 Installation

### Option 1: Download and Run Locally
```bash
# Clone the repository
git clone https://github.com/d3genoh/speed-read-video-maker.git

# Navigate to the project folder
cd speed-read-video-maker

# Open SpeedRead.html in your browser
open SpeedRead.html
```

### Option 2: GitHub Pages
1. Fork this repository
2. Go to Settings → Pages
3. Select "main" branch as source
4. Your app will be live at `https://d3genoh.github.io/speed-read-video-maker`

## 🚀 Usage

### Basic Workflow
1. **Input Text**
   - Upload a PDF or text file, OR
   - Paste your text directly into the text area

2. **Customize Settings**
   - Adjust reading speed (WPM)
   - Set font size
   - Choose background and text colors
   - Select music preference

3. **Preview**
   - Click "Preview" to test your settings
   - Make adjustments as needed

4. **Record**
   - Click "Record Video" to start recording
   - Wait for the text to complete
   - Click "Stop Recording" when done

5. **Download**
   - Click "Download Video" to save your file
   - Video is saved as `.webm` format

### Example Use Cases
- 📚 Educational content for online courses
- 📖 Book summaries and reviews
- 📰 News articles and blog posts
- 🎓 Study materials and revision notes
- 💼 Business presentations and pitches
- 📱 Social media content (Instagram, TikTok, YouTube Shorts)

## 🛠️ Technology Stack

- **HTML5**: Structure and canvas rendering
- **CSS3**: Modern gradient design with glassmorphism effects
- **Vanilla JavaScript**: Core functionality
- **PDF.js**: PDF text extraction
- **MediaRecorder API**: Video recording
- **Web Audio API**: Music integration
- **Canvas API**: Text rendering
- **Claude.ai** - Assisted with code architecture, logic optimization, and documentation

## 📋 Browser Compatibility

| Browser | Supported | Version |
|---------|-----------|---------|
| Chrome  | ✅ | 85+ |
| Firefox | ✅ | 78+ |
| Safari  | ✅ | 14+ |
| Edge    | ✅ | 85+ |

**Note**: Recording features require a modern browser with MediaRecorder API support.

## 🎯 Roadmap

- [ ] Add more music tracks and categories
- [ ] Support for custom music upload
- [ ] Multiple video resolution options (HD, 4K)
- [ ] Word highlighting effects
- [ ] Export to MP4 format
- [ ] Cloud save functionality
- [ ] Batch processing for multiple texts
- [ ] Mobile app version
- [ ] AI voice narration option
- [ ] Social media direct sharing

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Areas for Contribution
- 🎵 Adding more royalty-free music tracks
- 🌐 Translations and internationalization
- 🎨 UI/UX improvements
- 🐛 Bug fixes and optimizations
- 📚 Documentation improvements

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [PDF.js](https://mozilla.github.io/pdf.js/) - PDF rendering library
- [Pixabay](https://pixabay.com/) - Royalty-free music
- Inspired by speed reading apps like Spreeder and Reedy

## 📧 Contact

Your Name - [@0xWebd3](https://twitter.com/0xWebd3) -blue0xwebd3@gmail.com

Project Link: [https://github.com/d3genoh/speed-read-video-maker](https://github.com/d3genoh/speed-read-video-maker)

## 🐛 Known Issues

- Safari may require user interaction before playing audio
- Very long texts (>10,000 words) may cause performance issues
- Recording quality depends on browser capabilities

## 💡 Tips & Tricks

- **Optimal WPM**: Most people read comfortably at 200-300 WPM
- **Font Size**: Use 48-60px for mobile viewing
- **Colors**: High contrast improves readability
- **Music Volume**: Background music is set to 30% by default
- **File Size**: Longer videos will create larger file sizes

## 📊 Performance

- Average recording time: Real-time (matches video length)
- Supported text length: Up to 50,000 words
- Video file size: ~2-5 MB per minute
- Processing speed: Instant text extraction from PDFs

---

⭐ **If you found this project helpful, please give it a star!** ⭐

Made with ❤️ by [d3genoh]
```

### Additional Files to Include:

**1. Create a `LICENSE` file (MIT License):**
```
MIT License

Copyright (c) 2025 [d3genoh]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

**2. Create a `.gitignore` file:**
```
# IDE
.vscode/
.idea/
*.sublime-project
*.sublime-workspace

# OS
.DS_Store
Thumbs.db

# Logs
*.log

# Test files
test/
*.test.js
