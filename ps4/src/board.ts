import { readFile } from 'node:fs/promises';

export class Board {
  // TODO: specify the mutable, concurrency-safe abstraction and choose the representation.
  private constructor() {}

  public static async parseFromFile(filename:string):Promise<Board> {
    // Reading the file here makes I/O plumbing available, but validating/parsing its contents remains your task.
    const contents=await readFile(filename,'utf8'); void contents;
    throw new Error('TODO: validate board-file grammar and construct Board');
  }
}
