import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    public getHello(): string {
    return 'Mysow Myaow';
  }

  public Introduce(): string {
    return 'My name is Tom';
}
}
