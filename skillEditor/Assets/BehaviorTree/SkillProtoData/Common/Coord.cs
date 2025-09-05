using System;
using UnityEngine;

[Serializable]
public class Coord
{
    public CoordType CoordType;
    public int CoordValue;
    public Vector3 Offset;
    public bool Self;
}