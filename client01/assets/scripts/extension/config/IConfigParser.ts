/**
 * @description: 
 * @author: Zeros
 */

import { BinaryReader } from "../stream/buffer/BinaryReader";

export interface IConfigParser
{
    WriteBinaryData(buffer:BinaryReader):void;
}