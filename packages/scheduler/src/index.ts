
export class Scheduler {
  schedule(task: () => Promise<void>) {
    return task();
  }
}
