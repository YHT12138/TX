import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { BattelFormationData } from "../../data/BattleDataDefine";

/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-27 14:22:19
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-09 11:26:10
 */
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattelFormation")
export default class BattelFormation extends BaseComponent {

    @property(cc.Node)
    item: cc.Node = undefined;

    @property(cc.Node)
    posNodesParent : cc.Node = undefined; 
    
    private _data : BattelFormationData = undefined;
    private _isStart: boolean = false;
    
    public set data (d: BattelFormationData){
        this._data = d;
        // this.log("设置阵容", d);
        this.updateData()
    }

    public get data () : BattelFormationData{
        return this._data;
    }


    private _posList : cc.Vec3[] = [];
    private _cloneObj !: cc.Node;
    private _root : cc.Node = undefined;


    onLoad() {
        this._root = this.item.parent;
    }

    start () {
        this._isStart = true;
        this.loadPos();
        // if (this.item && !this._cloneObj) {
        
        //     this.item.removeFromParent();
        //     this._cloneObj = this.item;
            // this.addDynamicNode(this._cloneObj);
        // }
        this.updateData();
    }
    
    loadPos(){
        for (let i = 0; i < this.posNodesParent.children.length; i++) {
            let child = this.posNodesParent.children[i];
            this._posList.push(child.position.clone())
        }
    }

    reset(){
        this._data = undefined;
    }


    updateData(){
        if(this._data && this._isStart){
            for (let i = 0; i < this._data.list.length; i++) {
                let d = this._data.list[i];
                let node = this._root.children[i]
                if(!node){
                    node = cc.instantiate(this.item);
                }
                // this.addDynamicNode(node);
                this._root.addChild(node)
                let item = node.getComponent(BaseItem);
                let pos = this._posList[d.pos].clone();
                item.node.position = pos;
                if(item){
                    if (this._data.decorateItemFunc) {
                        this.data.decorateItemFunc(item, d);
                    } else {
                        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, d.code) as HeroDataLoader;
                        loader.showLevel = d.level;
                        item.loader = loader;
                    }
                }
            }

            for (let i = this._data.list.length; i < this._root.children.length; i++) {
                this._root.children[i].active = false;
            }
        }
    }

    protected onDisable(): void {
        // this.releaseDynamicNode();
    }

    protected onDestroy(): void {
        this._cloneObj = undefined;
    }
}
