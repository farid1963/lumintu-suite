type JobData = Record<string, any>;

class DummyQueue {
  async add(
    _name: string,
    _data: JobData
  ) {
    return {
      id: Date.now(),
      success: true,
    };
  }

  async getJobCounts() {
    return {
      active: 0,
      completed: 0,
      failed: 0,
      waiting: 0,
      delayed: 0,
    };
  }

  async drain() {
    return;
  }
}

const dummyQueue =
  new DummyQueue();

export const queues = {
  email: dummyQueue,
  order: dummyQueue,
  download: dummyQueue,
  affiliate: dummyQueue,
  analytics: dummyQueue,
};

export const queueEvents = {
  email: null,
  order: null,
  download: null,
  affiliate: null,
  analytics: null,
};

export async function addEmailJob<T>(
  _name: string,
  _data: T
) {
  return {
    success: true,
  };
}

export async function addOrderJob<T>(
  _name: string,
  _data: T
) {
  return {
    success: true,
  };
}

export async function addDownloadJob<T>(
  _name: string,
  _data: T
) {
  return {
    success: true,
  };
}

export async function addAffiliateJob<T>(
  _name: string,
  _data: T
) {
  return {
    success: true,
  };
}

export async function addAnalyticsJob<T>(
  _name: string,
  _data: T
) {
  return {
    success: true,
  };
}

export function createWorker(
  _queueName: string,
  _processor: any
) {
  return {
    close: async () => {},
    on: (
      _event?: string,
      _handler?: any
    ) => {},
  };
}

export async function getQueueStats() {
  return {
    email: {},
    order: {},
    download: {},
    affiliate: {},
    analytics: {},
  };
}

export async function cleanQueues() {
  return;
}

export default queues;