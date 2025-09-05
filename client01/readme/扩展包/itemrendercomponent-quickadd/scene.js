'use strict';

module.exports = {

    'query-node': function (event, data) {
        // 返回结果给主进程
        Editor.Ipc.sendToPanel("scene", "scene:query-node", data.uuid, (err, ret) => {
            event&&event.reply(null, ret);
        });
    },


    'set-length': function (event, data) {
        // 添加组件到节点
        Editor.Ipc.sendToPanel('scene', 'scene:set-property', {
            id: data.uuid,
            isSubProp: false,
            path: "attachData.length",
            type: undefined,
            value: data.length
        })
        event && event.reply && event.reply(null);
    },

    'set-target-value':function(event, data) {
        let t = {
            id: data.uuid,
            isSubProp: false,
            path: `attachData.${data.pos}.target.target`,
            type:"cc.Node",
            value: {uuid:data.targetUuid}
        }
        // Editor.log(JSON.stringify(t))
        Editor.Ipc.sendToPanel('scene', 'scene:set-property', t, ()=>{
            event&&event.reply && event.reply(null);
        })
    },

    'set-value-value':function(event, data) {
        let t = {
            id: data.uuid,
            isSubProp: false,
            path: `attachData.${data.pos}.value.target`,
            type:"cc.Node",
            value: {uuid:data.targetUuid}
        }
        // Editor.log(JSON.stringify(t))
        Editor.Ipc.sendToPanel('scene', 'scene:set-property', t, ()=>{
            event.reply && event.reply(null);
        })
    },

    'set-value-component':function(event, data) {
        let t = {
            id: data.uuid,
            isSubProp: false,
            path: `attachData.${data.pos}.value.component`,
            type:"String",
            value:data.name
        }
        // Editor.log(JSON.stringify(t))
        Editor.Ipc.sendToPanel('scene', 'scene:set-property', t, ()=>{
            event.reply && event.reply(null);
        })
    }
}