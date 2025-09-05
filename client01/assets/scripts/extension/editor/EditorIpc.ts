/*
 * @Descripttion: 修改editor模式方便开发
 * @version:
 * @Author: yf
 * @Date: 2023-09-05 14:40:44
 * @LastEditors: yf
 * @LastEditTime: 2023-09-05 14:54:22
 */


if (CC_EDITOR) {
    //@ts-ignore
    if (!cc._BaseNode.prototype.addComponentOri) {
        //@ts-ignore
        cc._BaseNode.prototype.addComponentOri = cc._BaseNode.prototype.addComponent
        cc.js.get(cc._BaseNode.prototype, 'addComponent', function () {
            return (typeOrClassName) => {
                if (typeOrClassName == cc.Sprite) {
                    typeOrClassName = cc.js.getClassByName("GameSprite")
                };
                if (typeOrClassName == sp.Skeleton) {
                    typeOrClassName = cc.js.getClassByName("GameSpine")
                };
                return this.addComponentOri(typeOrClassName)
            }
        });
    }


    if (false && !Editor.Ipc.sendToPanel1) {
        Editor.Ipc.sendToPanel1 = Editor.Ipc.sendToPanel
        Editor.Ipc.sendToPanel = (a, b, ...c) => { b != "scene:query-node" && b != "scene:query-hierarchy" && console.log("sendToPanel", a, b, ...c); Editor.Ipc.sendToPanel1(a, b, ...c) }


        Editor.Ipc.sendToMain1 = Editor.Ipc.sendToMain;
        Editor.Ipc.sendToMain = (a, b, ...c) => { console.log("Editor.Ipc.sendToMain", a, b, ...c); Editor.Ipc.sendToMain1(a, b, ...c) }

        Editor.Ipc.sendToAll1 = Editor.Ipc.sendToAll
        Editor.Ipc.sendToAll = (a, b, ...c) => { console.log("sendToAll", a, b, ...c); Editor.Ipc.sendToAll1(a, b, ...c) }
    }
}