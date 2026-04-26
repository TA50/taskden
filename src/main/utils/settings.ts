import { app } from 'electron';
import fs from 'fs';
import path from 'path';

interface Settings {
  recentWorkspaces: string[];
  lastWorkspace?: string;
}

export class SettingsManager {
  private settings: Settings = { recentWorkspaces: [] };
  private initialized = false;

  private getSettingsFile() {
    return path.join(app.getPath('userData'), 'settings.json');
  }

  private ensureInitialized() {
    if (this.initialized) return;
    this.load();
    this.initialized = true;
  }

  private load() {
    try {
      const file = this.getSettingsFile();
      console.log(`[main:settings] Loading settings from: ${file}`);
      if (fs.existsSync(file)) {
        const data = fs.readFileSync(file, 'utf-8');
        const loaded = JSON.parse(data);
        this.settings = {
          recentWorkspaces: Array.isArray(loaded.recentWorkspaces) ? loaded.recentWorkspaces : [],
          lastWorkspace: loaded.lastWorkspace
        };
        console.log(`[main:settings] Loaded ${this.settings.recentWorkspaces.length} recent workspaces.`);
      } else {
        console.log('[main:settings] Settings file not found, using defaults.');
        this.settings = { recentWorkspaces: [] };
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
      this.settings = { recentWorkspaces: [] };
    }
  }

  private save() {
    try {
      const file = this.getSettingsFile();
      const dir = path.dirname(file);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      console.log(`[main:settings] Saving settings to: ${file}`);
      fs.writeFileSync(file, JSON.stringify(this.settings, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  }

  getSettings(): Settings {
    this.ensureInitialized();
    return this.settings;
  }

  addRecentWorkspace(workspacePath: string) {
    if (!workspacePath || typeof workspacePath !== 'string') {
      console.warn(`[main:settings] Invalid workspace path ignored: ${workspacePath}`);
      return;
    }

    this.ensureInitialized();
    
    // Remove if already exists to move to top
    this.settings.recentWorkspaces = this.settings.recentWorkspaces.filter(p => p !== workspacePath);
    
    // Add to top
    this.settings.recentWorkspaces.unshift(workspacePath);
    
    // Limit to 10
    if (this.settings.recentWorkspaces.length > 10) {
      this.settings.recentWorkspaces = this.settings.recentWorkspaces.slice(0, 10);
    }
    
    this.settings.lastWorkspace = workspacePath;
    this.save();
  }

  clearRecentWorkspaces() {
    this.ensureInitialized();
    this.settings.recentWorkspaces = [];
    this.settings.lastWorkspace = undefined;
    this.save();
  }
}

export const settingsManager = new SettingsManager();
