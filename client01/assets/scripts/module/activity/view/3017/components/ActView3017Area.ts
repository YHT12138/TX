import { BaseComponent } from "../../../../../extension/components/BaseComponent";


const { ccclass, property } = cc._decorator;


@ccclass
export class ActView3017Area extends BaseComponent {


    @property(cc.Graphics)
    shape:  cc.Graphics = undefined

    private rect: cc.Rect;

    setShape(rx: number, ry : number){

        this.node.width = rx * 2;
        this.node.height = ry;
        this.shape.clear();
        this.shape.ellipse(0, 0, rx, ry);
        this.shape.close();
        this.shape.fill();

        this.node.zIndex =  10;
        this.rect = new cc.Rect(this.node.x - rx, this.node.y - ry, rx * 2, ry);
    }

    isIn( p: cc.Vec2 ): boolean{

        //考虑了锚点的
        if(!this.rect.contains(p)) return false;

        let i_X = p.x - this.node.x;
        let i_Y = p.y - this.node.y;
        
        let i_SquareA = this.rect.width * this.rect.width * 0.25;
        let i_SquareB = this.rect.height * this.rect.height;
        return  i_SquareB * ( i_X * i_X) + i_SquareA * ( i_Y * i_Y) <= i_SquareA * i_SquareB;
    }

}