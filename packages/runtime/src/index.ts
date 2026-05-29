
export class Runtime {
  async execute<T>(task: () => Promise<T>): Promise<T> {
    return task();
  }
}
