using System.Collections.Generic;
using UnityEngine;

[System.Serializable]
public class UIComponentData : BaseClass
{

    public string goName;
    public GameObject go;
    public List<Object> components;

    public UIComponentData(string name, GameObject go)
    {
        this.goName = name;
        this.go = go;
        this.components = new List<Object>();
    }

    public void TryAddUIComponentData(Object component)
    {
        if(!this.components.Contains(component))
        {
            this.components.Add(component);
        }
    }
}