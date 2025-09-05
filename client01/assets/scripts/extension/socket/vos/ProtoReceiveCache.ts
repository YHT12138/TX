export class ProtoReceiveCache
{
    public size:number;//包内容尺寸 readShort()
    public ssid:number;//sid readByte()
    public id:number;//当前包序号 readByte()
    public module:number;//模块id readByte()
    public cmd:number;//指令id readShort()
    
    public isCompress:boolean;//压缩标记 readByte();
    public context:Uint8Array;
}