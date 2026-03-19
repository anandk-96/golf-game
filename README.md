# 🏌️ Golf Challenge - Mobile Game

A golf mobile game built with Expo and React Native. Aim, swing, and score your way through challenging courses!

## 🎮 Features

- **Vertical Golf Course** - Only vertical gameplay (top to bottom)
- **Drag & Joystick Controls** - Aim direction and set power with intuitive touch controls
- **Physics-Based Ball Movement** - Realistic ball physics with friction and bounce
- **Course Hazards** - Sand traps, water hazards, and walls that affect gameplay
- **Stroke Counter** - Track your score and try to beat par
- **5 Challenging Levels** - From easy practice greens to expert challenges

## 📱 Project Structure

```
golf-game/
├── assets/                    # Images and icons
├── src/
│   ├── components/            # Reusable components
│   │   └── README.md          # Component documentation
│   ├── constants/             # Theme, colors, level data
│   │   └── theme.js           # Golf-themed colors and constants
│   ├── screens/               # Screen components
│   │   ├── StartScreen.js     # Golf-themed start screen
│   │   ├── LevelSelectionScreen.js  # 5 levels display
│   │   └── GameScreen.js      # Game placeholder
│   └── styles/                # Common styles
│       └── commonStyles.js    # Reusable styles
├── App.js                     # Navigation setup
├── app.json                   # Expo configuration
├── babel.config.js            # Babel configuration
└── package.json               # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (optional, can use npx)

### Installation

Run these commands to install and start the project:

```bash
# Install dependencies
npm install

# Start the development server
npx expo start
```

Or with yarn:

```bash
yarn install
yarn start
```

### Running on Devices

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Physical Device**: Scan the QR code with the Expo Go app

## 🎯 Current Status

✅ **Completed:**
- Project structure with Expo
- Golf-themed start screen with animated elements
- Level selection screen with 5 levels
- Game screen placeholder with controls preview
- Theme system with golf colors

🔄 **In Progress / To Implement:**
- Actual golf gameplay mechanics
- Ball physics simulation
- Joystick and drag controls
- Course hazards (sand, water, walls)
- Stroke counting and scoring

## 🎨 Theme Colors

- **Golf Green**: `#1a5f2e` - Primary background
- **Fairway**: `#4a9c5d` - Course surface
- **Gold**: `#d4af37` - UI accents and buttons
- **Sand**: `#f4d03f` - Sand traps
- **Water**: `#3498db` - Water hazards

## 📝 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
