export interface LoadTask {
  id: string;
  weight?: number;
  run: () => Promise<void>;
}

export class QueueLoader {
  private queue: LoadTask[] = [];
  private maxConcurrent: number;
  private timeoutMs: number;
  private totalWeight = 0;
  private completedWeight = 0;
  private pLoad = 0;
  private pCompile = 0;
  private smoothedLoad = 0;
  private finished = false;

  constructor(maxConcurrent = 4, timeoutMs = 25000) {
    this.maxConcurrent = maxConcurrent;
    this.timeoutMs = timeoutMs;
  }

  add(task: LoadTask): void {
    const w = task.weight ?? 1;
    this.totalWeight += w;
    this.queue.push({ ...task, weight: w });
  }

  setCompileProgress(compiled: number, total: number): void {
    this.pCompile = total > 0 ? Math.min(1, compiled / total) : 1;
  }

  async start(): Promise<void> {
    if (this.queue.length === 0) {
      this.pLoad = 1;
      this.finished = true;
      return;
    }

    const items = [...this.queue];
    this.queue = [];
    let cursor = 0;

    const runWorker = async (): Promise<void> => {
      while (cursor < items.length) {
        const task = items[cursor++];
        const w = task.weight ?? 1;
        try {
          await Promise.race([
            task.run(),
            new Promise<void>((_, reject) =>
              window.setTimeout(
                () => reject(new Error(`Timeout: ${task.id}`)),
                this.timeoutMs
              )
            ),
          ]);
        } catch (err) {
          console.warn(`[QueueLoader] Task "${task.id}" failed:`, err);
        } finally {
          this.completedWeight += w;
          this.pLoad =
            this.totalWeight > 0
              ? Math.min(1, this.completedWeight / this.totalWeight)
              : 1;
        }
      }
    };

    const workers = Array.from(
      { length: Math.min(this.maxConcurrent, items.length) },
      () => runWorker()
    );
    await Promise.all(workers);
    this.pLoad = 1;
    this.finished = true;
  }

  update(dt: number): number {
    // smoothedLoad rises toward pLoad at max 1 unit/second
    if (this.smoothedLoad < this.pLoad) {
      this.smoothedLoad = Math.min(this.pLoad, this.smoothedLoad + dt);
    }
    return this.pCompile * 0.1 + this.smoothedLoad * 0.9;
  }

  get isReady(): boolean {
    return this.finished && this.pCompile >= 1 && this.smoothedLoad >= 0.999;
  }
}

export class DeferredSceneGroup {
  readonly id: string;
  readonly anchorSelector: string;
  private loader = new QueueLoader(2, 25000);
  private started = false;
  private ready = false;
  private failed = false;
  private onComplete?: () => void;
  private onFail?: () => void;

  constructor(
    id: string,
    anchorSelector: string,
    tasks: LoadTask[],
    onComplete?: () => void,
    onFail?: () => void
  ) {
    this.id = id;
    this.anchorSelector = anchorSelector;
    for (const t of tasks) this.loader.add(t);
    this.onComplete = onComplete;
    this.onFail = onFail;
  }

  distanceToViewport(): number {
    const el = document.querySelector<HTMLElement>(this.anchorSelector);
    if (!el) return Number.POSITIVE_INFINITY;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (rect.top <= vh && rect.bottom >= 0) return 0;
    return rect.top > vh ? rect.top - vh : -rect.bottom;
  }

  start(): void {
    if (this.started || this.ready || this.failed) return;
    if (document.hidden) return;
    this.started = true;
    this.loader
      .start()
      .then(() => {
        this.loader.setCompileProgress(1, 1);
        this.ready = true;
        this.onComplete?.();
      })
      .catch(() => {
        this.failed = true;
        this.onFail?.();
      });
  }

  get isStarted(): boolean {
    return this.started;
  }

  get isReady(): boolean {
    return this.ready;
  }
}
