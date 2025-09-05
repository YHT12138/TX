/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:21:33 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 18:20:04
 */

import { RefClass } from "../../../extension/basecore/RefDecorator";
import { FishModelComponent } from "../component/FishModelComponent";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { resource } from "../../../extension/resources/ResourceManager";
import { IPoolInstance } from "../../../extension/pool/IPoolInstance";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BaseLog } from "../../../extension/log/BaseLog";
import { List } from "../../../extension/basecore/List";
import { FishLO } from "../../../config/FishLO";

@RefClass
export class FishingBoxFish extends BaseLog implements IPoolInstance {
    private _parent: cc.Node;
    private _fish: cc.Node;
    private _boxSize: cc.Size;
    private _loader : number = 0;
    private _dataList: List<Fish_GameDef_S2C>;
    private _tween: cc.Tween;
    private _moveCount: number = 0;
    private offsetX = 0;

    public init(datas: List<Fish_GameDef_S2C>, _parent: cc.Node): void {
        this._parent = _parent;
        this._dataList = datas;
        this._boxSize = _parent.getContentSize();
        if(this._fish){
            if(!this._fish.parent){
                this._parent.addChild(this._fish);
            }
            let randomX = RandomUtils.getRandomInt(0, this._parent.width);
            let randomY = RandomUtils.getRandomInt(0, this._parent.height);
            this._fish.position = cc.v3(randomX, randomY, 0)
            this.updateModel();
        }else{
            if(!this._loader){
                this._loader = resource.ResourceManager.sInstance.load("fishing/prefabs/fishModel", cc.Prefab, (err: Error, prefab: cc.Prefab) => {
                    if (err != null) {
                        this.logError("FishModel加载失败");
                        this._loader = 0;
                        return;
                    }
                    this._fish = cc.instantiate(prefab)
                    this._parent.addChild(this._fish);
                    let randomX = RandomUtils.getRandomInt(0, this._parent.width);
                    let randomY = RandomUtils.getRandomInt(0, this._parent.height);
                    this._fish.position = cc.v3(randomX, randomY, 0)
                    this.updateModel()
                })
            }
        }
    }

    private updateModel(){
        let data = this._dataList.getRandom();
        let fishModel = this._fish.getComponent(FishModelComponent)
        fishModel.data =data.code

        // let fishCfg = FishLO.get(data.code)
        // if (fishCfg.xoffset == 0) {
        //     this.offsetX = - this._fish.width * this._fish.scaleY / 2
        // }else{
        //     this.offsetX = 0;
        // }

        let fishCfg = FishLO.get(data.code)
        this.offsetX = fishCfg.xoffset
        this._moveCount = 5;
        this._getRandomFish();
    }

    private _getRandomFish() {
        // 控制左右游动的范围幅度必须大于鱼的长度
        if(this._tween){
            this._tween.stop();
        }  
        let randomX = RandomUtils.getRandomInt(0, this._boxSize.width);

        // 控制上下游动的范围幅度
        let randomAddY = RandomUtils.getRandomInt(-400, 400);
        let randomY = this._fish.y + randomAddY;
        randomY = Math.min(randomY, this._boxSize.height);
        randomY = Math.max(randomY, 0);

        if(this._moveCount <= 0){
            //游出去
            if(this._fish.x < this._boxSize.width * 0.5){
                randomX = 0 - this._fish.width - 100;
            }else{
                randomX = this._boxSize.width + this._fish.width  + 100;
            }
        }else{
            randomX = RandomUtils.getRandomInt(50, this._boxSize.width - 50);
        }

        var pos = cc.v2(randomX - this._fish.x, randomY - this._fish.y);
        var dis = Math.sqrt(pos.x * pos.x + pos.y * pos.y);
        let time = dis / 80
        let originScaleX = this._fish.scaleX;
        let cuScaleX = randomX > this._fish.x ? 1 : -1;
        let setX = this._fish.x;
        if (originScaleX != cuScaleX) {
            // 换方向游动了，因为spine的锚点原因，需要重新计算起始坐标
            if(this.offsetX == 0){
                setX = this._fish.x + (this._fish.width - this.offsetX)* cuScaleX 
            }
        }
        this._tween = cc.tween(this._fish)
        .set({ scaleX: cuScaleX, x: setX })
        .to(time, { x: randomX, y: randomY })
        .call(this.next.bind(this)).start()
    }

    private next() {
        this._moveCount --;
        if(this._moveCount < 0){
            this.updateModel()
        }else{
            this._getRandomFish()
        }
    }


    public impl(): void {
        if(this._fish && !this._fish.isValid){
            this._fish = null;
        }
    }

    public recover(): void {
        if(this._fish.isValid){
            this._fish.parent = null;
        }
        if(this._loader > 0){
            resource.ResourceManager.sInstance.stopLoad(this._loader);
            this._loader = 0;
        }
        if(this._tween){
            this._tween.stop();
            this._tween = undefined;
        }
    }
}