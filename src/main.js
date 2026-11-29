// ROOM v1 entry: feature bootstrap + original room runtime.
import "./runtime.js";
import { initRoom } from "./modules/room.js";
import { initPlayer } from "./modules/player.js";
import { initChat } from "./modules/chat.js";
import { initVoice } from "./modules/voice.js";
import { initFiles } from "./modules/files.js";
import { initSettings } from "./modules/settings.js";
initRoom(); initPlayer(); initChat(); initVoice(); initFiles(); initSettings();
