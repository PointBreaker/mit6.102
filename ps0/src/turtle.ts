/** Clean-room turtle API matching the public PS0 TypeDoc surface. */
export enum PenColor { Black = "black", Red = "red", Green = "green", Blue = "blue", Purple = "purple", Orange = "orange" }

export interface Turtle {
  color(color: PenColor): void;
  forward(units: number): void;
  getSVG(): string;
  turn(degrees: number): void;
}

/** Independently-written test helper; not MIT starter code. */
export class RecordingTurtle implements Turtle {
  public readonly commands: Array<{kind:"turn"|"forward"|"color", value:number|string}> = [];
  private x = 0; private y = 0; private heading = 0; private pen = PenColor.Black;
  private readonly lines: Array<[number,number,number,number,PenColor]> = [];
  color(c: PenColor): void { this.pen = c; this.commands.push({kind:"color", value:c}); }
  forward(units: number): void {
    if (units < 0) throw new Error('forward units must be nonnegative in this helper');
    const rad = this.heading * Math.PI / 180;
    const nx = this.x + units * Math.sin(rad); const ny = this.y + units * Math.cos(rad);
    this.lines.push([this.x,this.y,nx,ny,this.pen]); this.x=nx; this.y=ny;
    this.commands.push({kind:"forward", value:units});
  }
  turn(degrees: number): void { this.heading = (this.heading + degrees) % 360; this.commands.push({kind:"turn", value:degrees}); }
  get position(): readonly [number,number] { return [this.x,this.y]; }
  get currentHeading(): number { return this.heading; }
  getSVG(): string {
    const segs=this.lines.map(([x1,y1,x2,y2,c])=>`<line x1="${x1}" y1="${-y1}" x2="${x2}" y2="${-y2}" stroke="${c}"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-250 -250 500 500">${segs}</svg>`;
  }
}

export interface Point { readonly x: number; readonly y: number; }
