/**
 * paper-proofreading OpenCode plugin
 *
 * Auto-registers the bundled skills directory so OpenCode discovers
 * paper-proofreading and paper-proofreading-init without requiring
 * manual config.
 *
 * Slash commands live under commands/ in this repo — symlink or copy them
 * into ~/.config/opencode/commands/ to use /paper-proofreading and
 * /paper-proofreading-init as slash commands.
 *
 * Plugin loader pattern adapted from Jesse Vincent's superpowers plugin:
 * https://github.com/obra/superpowers
 */

import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillsDir = path.resolve(__dirname, '../../skills');

export const PaperProofreading = async () => {
  return {
    config: async (config) => {
      config.skills = config.skills || {};
      config.skills.paths = config.skills.paths || [];
      if (!config.skills.paths.includes(skillsDir)) {
        config.skills.paths.push(skillsDir);
      }
      return config;
    },
  };
};

export default PaperProofreading;
