using UnityEngine;

public interface ISubPanel
{
    GameObject DisplayObject { get; }

    GameObject ClickRespondObject { get; }

    void SetDisplayObject(GameObject displayObj);

    void Refresh();

    void Open(params object[] arg);

    void Show();

    void Hide();

    int ScrollIndex { get; set; }

    void Dispose();
}