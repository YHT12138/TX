'use strict';
const PACKAGE_NAME = 'itemrendercomponent-quickadd';

module.exports = {
  ListItemRenderComponentUuid: "55a5fdTj0lHu7drcliPTqMf",
  // register your ipc messages here
  selectUuids:[],
  parentUuid:"",
  componentName:"",
  componentUuid: "",
  originalLength: 0,
  messages: {
    'open'() {
      let uuids = this.getSelectedNodeUuids()
      if (!uuids[0]) return;
      this.parentUuid = uuids[0]
      this.selectUuids = uuids.slice(1)
      Editor.Scene.callSceneScript(PACKAGE_NAME, 'query-node', { uuid: uuids[0] }, (error, results) => {
        let componentData = this.getListItemrenderComponentChild(JSON.parse(results))
        Editor.log(JSON.stringify(componentData))
        this.originalLength = componentData.length
        this.componentName = componentData.name
        this.componentUuid = componentData.uuid
        if (!this.componentUuid) return
        this.setLength(uuids.length - 1 + this.originalLength)
      });
    }
  },

  /**
   * 当前选中的节点 UUID
   */
  getSelectedNodeUuids() {
    return Editor.Selection.curSelection('node');
  },

  getListItemrenderComponentChild(data) {
    let types = data.types;
    let components = data.value.__comps__ || []
    for (let index in components) {
      let component = components[index]
      if (component.type == this.ListItemRenderComponentUuid) {
        //原生ListItemRenderComponent
        let allName = component.value.name.value
        let beginIndex = allName.indexOf("<") || -1
        let endIndex = allName.indexOf(">") || allName.length
        let name = allName.slice(beginIndex + 1, endIndex)
        return {
          uuid: component.value.uuid.value,
          length: component.value.attachData.value.length,
          name:name,
        }
      } else {
        let info = types[component.type]
        let compoExtends = info.extends || []
        // Editor.log(JSON.stringify(compoExtends))
        // Editor.log((this.ListItemRenderComponentUuid))
        if (compoExtends.indexOf(this.ListItemRenderComponentUuid) >= 0) {
          let allName = component.value.name.value
          let beginIndex = allName.indexOf("<") || -1
          let endIndex = allName.indexOf(">") || allName.length
          let name = allName.slice(beginIndex + 1, endIndex)
          return {
            uuid: component.value.uuid.value,
            length: component.value.attachData.value.length,
            name:name,
          }
        }
      }
    }
  },

  setLength(length) {
    if(length < 0) return
    Editor.Scene.callSceneScript(PACKAGE_NAME, 'set-length', {length:length,uuid:this.componentUuid}, (error, results) => {
      this.setValue()
    });
  },

  setValue() {
    // Editor.log(this.selectUuids)
    while(this.selectUuids.length > 0){
      let pos = this.originalLength + this.selectUuids.length - 1
      if(pos >= 0){
        let targetUuid = this.selectUuids.shift()
        Editor.Scene.callSceneScript(PACKAGE_NAME, 'set-value-value', {
          pos:pos,
          uuid:this.componentUuid,
          targetUuid:this.parentUuid
        },()=>{});
        Editor.Scene.callSceneScript(PACKAGE_NAME, 'set-target-value', {
          pos:pos,
          uuid:this.componentUuid,
          targetUuid:targetUuid
        },()=>{});
        Editor.Scene.callSceneScript(PACKAGE_NAME, 'set-value-component', {
          pos:pos,
          uuid:this.componentUuid,
          name:this.componentName
        },()=>{});
      }
    }

    Editor.log("添加成功")

  }
};