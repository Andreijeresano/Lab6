# Laboratory 6 – React Native (Expo) Layout and Display Components

This project is a React Native profile card built with Expo for Laboratory 6. It demonstrates mobile layout and display components using a personalized profile, local and online images, scrollable content, and reusable styles.

## Features

- Personalized profile header with name, course, and local profile picture
- About Me, hobbies, and goals sections
- Responsive vertical layout using `View`, `Text`, and `ScrollView`
- Local image loading from `assets/profile.png`
- Online image loading from a URI with an offline fallback
- Safe-area support and a styled status bar/footer
- React Native styles organized with `StyleSheet.create()`

## Technologies Used

- React Native 0.88.2
- Expo SDK 58
- React 19
- JavaScript
- `expo-status-bar`
- `react-native-safe-area-context`

## Running the Application

1. Install Node.js and Expo prerequisites.
2. Open a terminal in this project directory.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Expo development server:

   ```bash
   npm start
   ```

5. Use Expo Go to scan the QR code, or press `a` for Android, `i` for iOS, or `w` for the web preview.

## Project Files

- `App.js` – main profile-card screen and styles
- `assets/profile.png` – local profile picture
- `app.json` – Expo application configuration
- `index.js` – application entry point
- `Written_Answers.txt` – Laboratory 6 written answers
