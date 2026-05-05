export class BaseRepository<T, C> {
  constructor(protected model: any) {}

  async findUnique<K extends keyof T>(key: K, value: T[K]): Promise<T | null> {
    return await this.model.findUnique({
      where: { [key]: value },
    });
  }

  async create(data: C): Promise<T> {
    return await this.model.create({ data });
  }
}
