# Jokes Generator

A simple web application that fetches and displays random dad jokes using the [icanhazdadjoke API](https://icanhazdadjoke.com/).

## Features

- Fetches random jokes from a public API.
- Uses **Axios** to handle HTTP requests.
- Displays jokes dynamically without reloading the page.
- Handles API errors with a user-friendly message.
- Uses **Webpack** for bundling, asset management, and development.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES Modules)
- Axios
- Webpack
- HTMLWebpackPlugin

## Getting Started

Clone the repository:

```bash
git clone git@github.com:muhammad-aslam-khan/joke-generator.git
cd joke-generator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

The production files will be generated in the `dist` directory.

## API

This project uses the free [icanhazdadjoke API](https://icanhazdadjoke.com/) to retrieve random dad jokes. Axios sends GET requests with an `Accept: application/json` header to receive joke data in JSON format.

## Live Demo

[View Jokes Generator](https://muhammad-aslam-khan.github.io/joke-generator/)

## License

This project is open-source and available for learning and personal use.
