# Eastern Coast Bank App

A modern banking application built with React Native, Expo, and React Native Paper.
This project supports both Mobile (iOS/Android) and Web.

## Prerequisites

- Node.js (v18 or newer)
- npm or yarn

## Setup

1. Install dependencies:
   ```bash
   cd bank-app
   npm install
   ```

## Running the App

### Web
To run the web version:
```bash
npx expo start --web
```

### Mobile (iOS/Android)
To run on mobile, you need the Expo Go app on your device.
```bash
npx expo start
```
Scan the QR code with your phone.

## Project Structure

- `app/`: Contains the screens and navigation (Expo Router).
  - `(tabs)/`: Main tab navigation (Home, Accounts, Transfer).
  - `_layout.tsx`: Root layout with PaperProvider.
- `components/`: Reusable components.

## Features

- **Dashboard**: View balance and recent transactions.
- **Accounts**: List of checking, savings, and credit card accounts.
- **Transfer**: Transfer money between accounts or to others.
