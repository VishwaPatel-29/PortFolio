# 🚀 Vishwa Patel - Portfolio Website

A modern, responsive portfolio website built with React, featuring an animated terminal interface, project showcase, and beautiful UI/UX design.

## ✨ Features

### 🎨 **Modern Design**
- **Dark/Light Theme Toggle**: Seamlessly switch between themes
- **Responsive Layout**: Optimized for all devices (mobile, tablet, desktop)
- **Smooth Animations**: Built with Framer Motion for engaging interactions
- **Glassmorphism Effects**: Modern UI with backdrop blur and transparency

### 💻 **Interactive Terminal**
- **Animated Typing Effect**: Line-by-line code display with blinking cursor
- **Floating Animation**: Subtle y-axis movement for visual interest
- **Skills Showcase**: Displays 13+ technical skills in terminal format
- **Auto-Loop**: Continuously repeats after completion

### 📊 **Projects Showcase**
- **20+ Projects**: Full portfolio with diverse tech stack
- **Featured Projects**: 3 highlighted projects on home page
- **Advanced Filtering**: Filter by technology (React, Node.js, HTML, CSS, etc.)
- **Project Cards**: Detailed information with live demos and GitHub links

### 🎯 **Sections**
- **Home**: Hero section with social links and CTA
- **About**: Split layout with terminal animation and personal info
- **Skills**: Comprehensive skill display with proficiency levels
- **Projects**: Featured projects with "View All" functionality
- **Education**: Academic background and achievements
- **Certificates**: Professional certifications and achievements

## 🛠️ Tech Stack

### **Frontend**
- **React 18**: Component-based architecture with hooks
- **React Router**: Client-side routing and navigation
- **Framer Motion**: Advanced animations and transitions
- **CSS3**: Modern styling with CSS variables
- **Responsive Design**: Mobile-first approach

### **Backend & Tools**
- **Vite**: Fast development and build tool
- **ESLint**: Code quality and consistency
- **Git**: Version control and collaboration

### **UI/UX**
- **Dark/Light Theme**: Persistent theme switching
- **Glassmorphism**: Modern visual effects
- **Micro-interactions**: Hover states and transitions
- **Accessibility**: Semantic HTML and ARIA support

## 📁 Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── About.jsx      # About section with terminal
│   │   ├── Home.jsx       # Hero section
│   │   ├── Projects.jsx    # Featured projects
│   │   ├── Skills.jsx     # Skills display
│   │   ├── Education.jsx  # Education section
│   │   ├── Certificates.jsx # Certificates showcase
│   │   ├── Navbar.jsx     # Navigation bar
│   │   └── ProjectCard.jsx # Individual project card
│   ├── pages/             # Route-based components
│   │   └── AllProjects.jsx # All projects page
│   ├── data/              # Static data
│   │   ├── projectsData.js # 20+ projects
│   │   └── certificatesData.js # Certifications
│   ├── styles/            # CSS files
│   │   ├── About.css      # About section styles
│   │   ├── Home.css       # Home section styles
│   │   ├── ProjectsNew.css # Projects styles
│   │   ├── AllProjects.css # All projects page
│   │   └── theme.css      # Theme variables
│   ├── context/           # React context
│   │   └── ThemeContext.jsx # Theme management
│   ├── assets/            # Images and media
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
└── README.md             # This file
```

## 🚀 Getting Started

### **Prerequisites**
- Node.js 16+ 
- npm or yarn

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/VishwaPatel-29/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   Navigate to http://localhost:5173
   ```

### **Build for Production**
```bash
npm run build
```

## 🎨 Customization

### **Theme Customization**
Edit `src/styles/theme.css` to modify:
- Color schemes
- Font families
- Spacing variables
- Shadow effects

### **Adding Projects**
1. Open `src/data/projectsData.js`
2. Add new project object:
   ```javascript
   {
     id: unique_id,
     name: "Project Name",
     description: "Project description",
     techStack: ["React", "Node.js", "MongoDB"],
     githubLink: "https://github.com/username/repo",
     liveDemo: "https://demo-url.com",
     image: import image_path,
     featured: true/false
   }
   ```

### **Terminal Customization**
Edit `src/components/About.jsx` in the `TerminalCard` component:
- Modify `terminalLines` array for custom content
- Adjust typing speed with timeout values
- Change colors in CSS classes

## 📱 Features Breakdown

### **Terminal Animation**
- **Typing Speed**: Configurable character-by-character display
- **Blinking Cursor**: Realistic terminal cursor animation
- **Floating Effect**: Smooth y-axis movement (4-second loop)
- **Color Coding**: Commands (gray), skills (green), status (gradient)

### **Project Filtering**
- **Dynamic Options**: Based on actual technologies used
- **Real-time Updates**: Instant filtering without page reload
- **Responsive Grid**: Adapts from 3 columns to 1 on mobile

### **Theme System**
- **CSS Variables**: Dynamic color switching
- **Local Storage**: Persists user preference
- **Smooth Transitions**: Animated theme changes
- **Component Integration**: All components respect theme

## 🎯 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Safari 14+

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices)
- **Bundle Size**: Optimized with code splitting
- **Load Time**: < 2 seconds on 3G
- **Core Web Vitals**: All metrics in green zone

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing React framework
- **Framer Motion** - For smooth animations library
- **React Icons** - For comprehensive icon library
- **Vite** - For fast development experience

## 📧 Contact

- **Portfolio**: https://vishwa-portfolio.vercel.app
- **GitHub**: https://github.com/VishwaPatel-29
- **LinkedIn**: https://www.linkedin.com/in/vishwa-patel-8664473a0/
- **Email**: vishwa29patel.cg@gmail.com

---

<div align="center">
  <p>Made with ❤️ by Vishwa Patel</p>
  <p>If you like this portfolio, please give it a ⭐️!</p>
</div>
