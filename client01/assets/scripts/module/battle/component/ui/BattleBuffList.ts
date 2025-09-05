
import { BaseComponent } from '../../../../extension/components/BaseComponent';
import { Dictionary } from '../../../../extension/basecore/Dictionary';
import { List } from '../../../../extension/basecore/List';
import { BuffData } from '../../data/BattleDataDefine';
import { BattleBuffIcon } from './BattleBuffIcon';

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleBuffList")
export class BattleBuffList extends BaseComponent {

    @property(cc.Prefab)
    icon: cc.Prefab = undefined

    private _buffs: Dictionary<number, cc.Node> = new Dictionary<number, cc.Node>();

    onLoad() {
    }

    start() {
        // [3]
    }

    onEnable() {
    }

    updateList(lst: List<BuffData>) {
        // this.log("刷新", lst);
        //删除不存在的
        let oldKeys = this._buffs.getKeys();
        let stack = {}
        for (let i = 0; i < oldKeys.length; i++) {
            let type = oldKeys.get(i);
            let miss = true;
            for (let j = 0; j < lst.length; j++) {
                if (lst.get(j).type == type) {
                    miss = false
                    break
                }
            }
            if (miss) {
                let obj = this._buffs.remove(type);
                obj?.destroy()
            }
        }

        let typeLevel = {};

        //修改创建新的
        for (let i = 0; i < lst.length; i++) {
            let buffData = lst.get(i);
            if(buffData.config.icon!=""){
                let obj = this._buffs.getValue(buffData.type)
     
    
                let oldNum = typeLevel[buffData.type] || 0;
                oldNum = oldNum + 1;
                typeLevel[buffData.type] = oldNum
    
                if (obj == undefined) {
                    // this.log("创建对象", buffData.type)
                    let obj = cc.instantiate(this.icon); //预加载
                    obj.parent = this.node;
                    this._buffs.add(buffData.type, obj);
                    let buffIcon = obj.getComponent(BattleBuffIcon);
                    if (buffIcon) {
                        buffIcon.data = buffData
                        buffIcon.stack = oldNum
                    }
                } else {
                    let buffIcon = obj.getComponent(BattleBuffIcon);
                    if (buffIcon) {
                        buffIcon.data = buffData
                        buffIcon.stack = oldNum
                    }
                }
                // this.log("buff层数", buffData.type, oldNum);
            }
        }
    }


    public clear(){
        for (let i = 0; i < this._buffs.length; i++) {
            let buff = this._buffs.getValueByIndex(i);
            buff.destroy();
        }
        this._buffs.clear();
    }

    onDisable() {
    }
}
