import HealthService from '../Services/HealthService.js';

/**
 * HealthController handles health-check HTTP requests.
 */
export class HealthController {
  static index(_req, res) {
    const payload = HealthService.getStatus();
    res.json(payload);
  }
}

export default HealthController;
