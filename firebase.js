import { createPublisher } from "./shared/firebase.js";

export const firebase = createPublisher("sportzone", import.meta.env);

