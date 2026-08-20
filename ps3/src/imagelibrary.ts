/** Lightweight clean-room substitute for the provided image-library boundary.
 * It intentionally avoids a native canvas dependency so parser/ADT work runs everywhere.
 * Replace/extend this boundary when you reach rendering.
 */
export interface Image { readonly width:number; readonly height:number; readonly name:string; }
export interface Canvas { width:number; height:number; }
export interface TextMetrics { readonly width:number; }

export class ImageLibrary {
  private readonly images = new Map<string,Image>();
  public constructor(dirname:'img', ...filenames:string[]) {
    void dirname; for (const name of filenames) this.images.set(name,{name,width:1,height:1});
  }
  public getImage(name:string):Image { const img=this.images.get(name); if(!img) throw new Error(`image not loaded: ${name}`); return img; }
}
export function createCanvas(width:number,height:number):Canvas { if(width<=0||height<=0) throw new Error('positive dimensions required'); return {width,height}; }
