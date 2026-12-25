import config from '../../config/index.js';

/**
 * HealthService provides application health status metadata.
 */
export class HealthService {
  static getStatus() {
    return {
      success: true,
      service: config.app.serviceName,
      status: 'ok',
      environment: config.app.nodeEnv,
      timestamp: new Date().toISOString(),
    };
  }
}

export default HealthService;
