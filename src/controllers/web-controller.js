import { readFileSync } from 'node:fs';
import { ValidationError } from '#errors';

const slammerData = JSON.parse(readFileSync(new URL('../slammers.json', import.meta.url), 'utf8'));

export function createWebController(container) {
  return {
    home(req, res) {
      if (req.currentUser) {
        res.redirect('/adventure');
        return;
      }

      res.render('pages/home', {
        title: 'Home',
        features: container.config.features,
        pageStylesheet: '/css/home.css',
      });
    },
    adventure(req, res) {
      res.render('pages/adventure', {
        title: 'Adventure',
        pageStylesheet: '/css/profile.css',
        slammers: slammerData.slammers,
        features: container.config.features,
      });
    },
    example(req, res) {
      res.render('pages/example', {
        title: 'Example',
        socketEnabled: container.config.features.socketIo,
      });
    },
    async teacher(req, res) {
      const players = await container.users.listUsersByDisplayName();
      res.render('pages/teacher', {
        title: 'Teacher',
        socketEnabled: container.config.features.socketIo,
        players,
        slammers: slammerData.slammers,
      });
    },
    async addSlammer(req, res) {
      const { slammerName } = req.body;

      await container.slammers.insertSlammer(userId, slammerName);
      res.redirect('/teacher');
    },
  };
}
