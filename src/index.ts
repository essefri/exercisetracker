import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

import { App, asset, cors, error } from 'bnjsx';
// import { json } from 'bnjsx';
import { Exercise } from './services/Exercise';

// Boot the app
const app = new App();

// Core middleware
app.use(asset); // static assets (public/)
// app.use(json);  // JSON body parsing
app.use(error); // error handler
app.use(cors); // allow cross-origin requests

// Register the service
app.register(Exercise);

// Start listening
app.start();
